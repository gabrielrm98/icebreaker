import { useState, useEffect } from 'react';
import { Image as ImageIcon, Copy, AlertCircle, Check, Sparkles, LogOut, Loader2, Coins, MessageSquare, X, Clock } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { Link, useNavigate } from 'react-router-dom';
import OpenAI from 'openai';

export default function Generator() {
    const [file, setFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [results, setResults] = useState<string[]>([]);
    const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);
    const [apiKey] = useState(() => import.meta.env.VITE_OPENAI_API_KEY || '');

    // Histórico
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [historyItems, setHistoryItems] = useState<{ id: string; results: string; created_at: string }[]>([]);
    const [isLoadingHistory, setIsLoadingHistory] = useState(false);

    // Auth e Créditos unificados com a Nuvem
    const { user, credits, refreshCredits, signOut } = useAuth();

    const navigate = useNavigate();

    useEffect(() => {
        if (isHistoryOpen && user) {
            loadHistory();
        }
    }, [isHistoryOpen, user]);

    const loadHistory = async () => {
        setIsLoadingHistory(true);
        const { data, error } = await supabase
            .from('histories')
            .select('id, results, created_at')
            .eq('user_id', user?.id)
            .order('created_at', { ascending: false });

        if (data && !error) {
            setHistoryItems(data);
        }
        setIsLoadingHistory(false);
    };

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFileSelected(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            handleFileSelected(e.target.files[0]);
        }
    };

    const handleFileSelected = (selectedFile: File) => {
        if (!selectedFile.type.startsWith('image/')) return;
        setFile(selectedFile);
        const reader = new FileReader();
        reader.onload = (e) => setPreview(e.target?.result as string);
        reader.readAsDataURL(selectedFile);
        setResults([]);
        setErrorMsg(null);
    };

    const generateResponses = async () => {
        if (!file || !preview) return;

        if (credits <= 0) {
            setErrorMsg("Você não possui mais créditos. Faça um upgrade de plano para continuar gerando.");
            return;
        }

        if (!apiKey) {
            setErrorMsg("Chave de API OpenAI não encontrada. Por favor, adicione VITE_OPENAI_API_KEY no seu arquivo .env");
            return;
        }

        setIsGenerating(true);
        setErrorMsg(null);

        try {
            const openai = new OpenAI({
                apiKey: apiKey,
                dangerouslyAllowBrowser: true
            });

            const response = await openai.chat.completions.create({
                model: "gpt-5.2", // Forçado o modelo conforme solicitado (cuidado com erro 404 de modelo não existente)
                messages: [
                    {
                        role: "system",
                        content: "Você é o IceBreaker, o maior especialista em flerte, sedução e habilidades sociais. Sua função é analisar detalhadamente o print de um Story e criar exatamente 10 mensagens iniciais ('abridores') focados em paquera, desenhados para gerar curiosidade e resposta.\n\nREGRAS DE OURO:\n1. NÃO seja genérico (evite 'Oi linda', 'Tudo bem?', 'Nossa que foto').\n2. Use elementos específicos da foto (objetos ao fundo, roupas, clima, o cachorro, o lugar, humor da pessoa) como gancho.\n3. Entregue exatamente 10 opções escalonadas em nível de ousadia/direcionamento: as primeiras 3 mais leves e engraçadas, as do meio focadas em charme e provocação leve, e as últimas 3 mais diretas e confiantes na intenção de flerte/encontro.\n4. Escreva respostas curtas de no máximo 2 linhas, altamente naturais (como se fossem mensagens casuais de WhatsApp/Direct).\n5. O retorno OBRIGATORIAMENTE deve conter só as 10 opções separadas por quebra de linha, sem introdução ou conclusão. Não numere as linhas."
                    },
                    {
                        role: "user",
                        content: [
                            { type: "text", text: "Me ajude a puxar assunto com algo relacionado a essa imagem:" },
                            {
                                type: "image_url",
                                image_url: {
                                    url: preview,
                                    detail: "auto" // A API da OpenAI aceita "low", "high" ou "auto". "media" não é uma opção nativa.
                                }
                            }
                        ]
                    }
                ],
                max_completion_tokens: 1000,
            });

            const aiText = response.choices[0].message.content;
            if (aiText) {
                // Separa as respostas na quebra de linha usando regras basicas de formatacao (-, *, ou nums)
                const options = aiText.split('\n')
                    .map(line => line.replace(/^[\d\-\*\.]+\s*/, '').trim())
                    .filter(line => line.length > 5);

                setResults(options.length > 0 ? options : [aiText]);
                // Deduzir 1 crédito via RPC / Update Database
                if (user) {
                    const { error: creditError } = await supabase.rpc('decrement_credits', {
                        user_id_param: user.id
                    });

                    if (!creditError) {
                        await refreshCredits(); // Sync credits value in context
                    }

                    // Salvar hitórico no bd
                    await supabase.from('histories').insert([{
                        user_id: user.id,
                        image_url: preview, // idealmente essa imagem primeiro seria enviada a um bucket do supabase, mas vamos salvar o base64 para o MVP local
                        results: aiText
                    }]);
                }
            }
        } catch (error: any) {
            console.error(error);
            setErrorMsg(error.message || "Ocorreu um erro ao chamar a inteligência artificial.");
        } finally {
            setIsGenerating(false);
        }
    };

    const copyToClipboard = (text: string, index: number) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const reset = () => {
        setFile(null);
        setPreview(null);
        setResults([]);
        setErrorMsg(null);
    };

    const handleLogout = async () => {
        await signOut();
        navigate('/');
    };

    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700 flex flex-col">
            {/* Header do App */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold shadow-sm">
                            IB
                        </div>
                        <span className="font-bold text-lg hidden sm:block">IceBreaker</span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full">
                            <Coins size={16} className={credits > 0 ? 'text-green-500' : 'text-red-500'} />
                            {credits} Crédito{credits !== 1 ? 's' : ''}
                        </div>
                        <button
                            onClick={() => setIsHistoryOpen(true)}
                            className="text-slate-500 hover:text-primary-600 transition-colors p-2 relative group"
                            title="Meus Abridores Salvos"
                        >
                            <MessageSquare size={20} />
                            <span className="absolute -top-1 -right-1 flex h-3 w-3 items-center justify-center rounded-full bg-primary-500 text-[9px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity">
                                !
                            </span>
                        </button>
                        <button onClick={handleLogout} className="text-slate-500 hover:text-red-500 transition-colors p-2 flex items-center gap-2" title="Sair da Conta">
                            <LogOut size={20} />
                            <span className="hidden sm:block text-sm font-medium">Sair</span>
                        </button>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full">
                <div className="mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-900 mb-2">Novo Abridor</h1>
                    <p className="text-slate-600">Faça o upload do print do story e deixe a IA fazer a mágica.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {/* Coluna Esquerda: Upload */}
                    <div className="flex flex-col gap-6">
                        {!preview ? (
                            <div
                                className="border-2 border-dashed border-slate-300 rounded-[2rem] bg-white p-12 text-center hover:bg-slate-50 hover:border-primary-400 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[400px]"
                                onDragOver={handleDragOver}
                                onDrop={handleDrop}
                                onClick={() => document.getElementById('file-upload')?.click()}
                            >
                                <input
                                    type="file"
                                    id="file-upload"
                                    className="hidden"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                />
                                <div className="w-20 h-20 bg-primary-50 text-primary-500 rounded-full flex items-center justify-center mb-6">
                                    <ImageIcon size={40} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">Selecione uma Imagem</h3>
                                <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">
                                    Arraste o print do story aqui, ou clique para buscar no seu celular/computador.
                                </p>
                                <div className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-full text-sm shadow-md shadow-primary-600/20">
                                    Procurar Arquivo
                                </div>
                            </div>
                        ) : (
                            <div className="relative rounded-[2rem] bg-slate-900 p-4 min-h-[400px] flex items-center justify-center overflow-hidden border border-slate-200 shadow-xl shadow-slate-200/50">
                                <img
                                    src={preview}
                                    alt="Preview"
                                    className="max-h-[500px] w-auto h-auto rounded-2xl object-contain z-10"
                                />
                                {/* Background blurred para preencher espaço vazio */}
                                <div
                                    className="absolute inset-0 opacity-40 blur-3xl scale-110 object-cover"
                                    style={{ backgroundImage: `url(${preview})`, backgroundPosition: 'center', backgroundSize: 'cover' }}
                                ></div>

                                <button
                                    onClick={reset}
                                    className="absolute top-6 right-6 z-20 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-medium transition-all"
                                    disabled={isGenerating}
                                >
                                    Trocar Imagem
                                </button>
                            </div>
                        )}
                    </div>

                    {/* Coluna Direita: Ações e Resultados */}
                    <div className="flex flex-col gap-6">
                        {/* Botão de Gerar */}
                        <div className="bg-white p-6 rounded-[2rem] border border-slate-200 shadow-sm">
                            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
                                <Sparkles className="text-primary-500" />
                                Gerar Mensagens
                            </h3>
                            <p className="text-slate-600 text-sm mb-6">
                                Nossa IA vai procurar ganchos de conversa e entregar 10 opções de paquera: das mais leves e sutis até as mais diretas.
                            </p>
                            <button
                                onClick={generateResponses}
                                disabled={!file || isGenerating}
                                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg ${!file
                                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                                    : isGenerating
                                        ? 'bg-primary-500 text-white cursor-wait animate-pulse'
                                        : 'bg-primary-600 hover:bg-primary-700 text-white shadow-primary-600/25 hover:-translate-y-0.5'
                                    }`}
                            >
                                {isGenerating ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                        Analisando imagem...
                                    </>
                                ) : (
                                    <>
                                        <MessageSquare size={20} />
                                        Gerar Abridores Incríveis
                                    </>
                                )}
                            </button>
                        </div>

                        {/* Erro */}
                        {errorMsg && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 flex items-start gap-3">
                                <AlertCircle className="shrink-0 mt-0.5" size={20} />
                                <div className="text-sm font-medium">{errorMsg}</div>
                            </div>
                        )}

                        {/* Resultados */}
                        {results.length > 0 && (
                            <div className="bg-gradient-to-br from-primary-50 to-white p-6 rounded-[2rem] border border-primary-100 shadow-sm flex flex-col gap-4">
                                <div className="flex items-center justify-between mb-2">
                                    <h3 className="text-lg font-bold text-slate-900">Suas opções:</h3>
                                </div>
                                <div className="space-y-4">
                                    {results.map((result, index) => (
                                        <div key={index} className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm relative group">
                                            <ImageIcon size={24} className="text-primary-600 group-hover:scale-110 transition-transform" />
                                            <p className="text-slate-700 font-medium pr-10">{result}</p>
                                            <button
                                                onClick={() => copyToClipboard(result, index)}
                                                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-primary-600 bg-slate-50 hover:bg-primary-50 rounded-lg transition-colors"
                                            >
                                                {copiedIndex === index ? <Check size={18} className="text-emerald-500" /> : <Copy size={18} />}
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => setResults([])}
                                    className="w-full mt-6 py-3 border-2 border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 hover:border-slate-300 transition-colors"
                                >
                                    Limpar Respostas
                                </button>
                            </div>
                        )}

                        {!results.length && !isGenerating && preview && (
                            <div className="flex-1 border-2 border-dashed border-slate-200 rounded-[2rem] flex flex-col items-center justify-center text-slate-400 p-8 text-center min-h-[200px]">
                                <MessageSquare size={32} className="mb-4 opacity-50" />
                                <p>Aguardando você clicar em gerar para mostrar os resultados aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </main>

            {/* Modal / Sidebar de Histórico */}
            {isHistoryOpen && (
                <div className="fixed inset-0 z-50 flex justify-end">
                    <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsHistoryOpen(false)} />
                    <div className="relative w-full max-w-md bg-white h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-right">
                        <div className="flex items-center justify-between border-b pb-4 border-slate-100">
                            <div className="flex items-center gap-2">
                                <MessageSquare className="text-primary-500" size={24} />
                                <h3 className="font-bold text-xl text-slate-800">Meus Abridores</h3>
                            </div>
                            <button onClick={() => setIsHistoryOpen(false)} className="text-slate-400 hover:text-slate-600 p-2">
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto mt-6 space-y-6 pb-20">
                            {isLoadingHistory ? (
                                <div className="flex justify-center items-center py-10">
                                    <Loader2 className="animate-spin text-primary-500" size={24} />
                                </div>
                            ) : historyItems.length === 0 ? (
                                <div className="text-center py-10 text-slate-500 flex flex-col items-center">
                                    <Clock size={48} className="mb-4 text-slate-300" />
                                    <p>Nenhuma mensagem salva ainda.<br />Gere sua primeira para guardá-la aqui!</p>
                                </div>
                            ) : (
                                historyItems.map((item) => (
                                    <div key={item.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100 shadow-sm">
                                        <div className="text-xs text-slate-400 mb-2 flex items-center justify-between">
                                            <span>
                                                {new Intl.DateTimeFormat('pt-BR', { dateStyle: 'short', timeStyle: 'short' }).format(new Date(item.created_at))}
                                            </span>
                                        </div>
                                        <div className="text-sm font-medium text-slate-700 space-y-2 relative">
                                            {item.results.split('\n').filter(r => r.length > 5).map((line, i) => (
                                                <div key={i} className="group relative pr-10">
                                                    <p>{line}</p>
                                                    <button
                                                        onClick={() => copyToClipboard(line, parseInt(`${item.id}${i}`))}
                                                        className="absolute -top-1 -right-2 p-1.5 text-slate-400 hover:text-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        {copiedIndex === parseInt(`${item.id}${i}`) ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
