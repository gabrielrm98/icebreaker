import { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';
import { ArrowLeft, Coins, Receipt, CreditCard, Sparkles, Loader2, AlertCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Store() {
    const { credits } = useAuth();
    const [loadingPack, setLoadingPack] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState<string | null>(null);

    const packs = [
        {
            id: 'pack_10',
            title: 'Pacote Starter',
            credits: 10,
            price: 5.00,
            popular: false,
            desc: 'Ideal para testar e flertar pelo fim de semana.'
        },
        {
            id: 'pack_50',
            title: 'Pacote Casanova',
            credits: 50,
            price: 15.90,
            popular: true,
            desc: 'Você rende assunto por semanas inteiras com esse pacote.'
        },
        {
            id: 'pack_150',
            title: 'Mestre da Lábia',
            credits: 150,
            price: 39.90,
            popular: false,
            desc: 'Nunca mais falte o que dizer. Perfeito para uso massivo.'
        }
    ];

    const handleBuy = async (pack: typeof packs[0]) => {
        setLoadingPack(pack.id);
        setErrorMsg(null);
        try {
            const { data, error } = await supabase.functions.invoke('create-payment', {
                body: { packId: pack.id, price: pack.price, credits: pack.credits }
            });

            if (error) throw new Error(error.message);
            if (!data?.checkoutUrl) throw new Error("Erro ao gerar link de pagamento.");

            // Redireciona para o Checkout Transparente do Mercado Pago
            window.location.href = data.checkoutUrl;

        } catch (error: any) {
            console.error(error);
            setErrorMsg("Houve um problema ao conectar com a operadora financeira. Tente novamente mais tarde.");
        } finally {
            setLoadingPack(null);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col font-sans">
            {/* Navbar Loja */}
            <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/app" className="text-slate-400 hover:text-primary-600 transition-colors">
                            <ArrowLeft size={24} />
                        </Link>
                        <span className="font-bold text-lg text-slate-800 flex items-center gap-2">
                            <CreditCard className="text-primary-500" size={20} />
                            Comprar Créditos
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-full">
                            <Coins size={16} className={credits > 0 ? 'text-green-500' : 'text-red-500'} />
                            <span className="font-medium text-slate-700">{credits}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="flex-1 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
                <div className="text-center mb-12">
                    <div className="inline-flex items-center justify-center p-3 bg-primary-100 text-primary-600 rounded-full mb-4">
                        <Sparkles size={32} />
                    </div>
                    <h1 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Recarregue sua lábia</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Escolha um pacote de créditos para que a Inteligência Artificial continue gerando os melhores abridores para você puxar assunto.
                    </p>

                    {errorMsg && (
                        <div className="mt-8 bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 flex flex-col sm:flex-row items-center justify-center gap-3 animate-in fade-in max-w-2xl mx-auto">
                            <AlertCircle className="shrink-0" size={20} />
                            <div className="text-sm font-medium">{errorMsg}</div>
                        </div>
                    )}
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {packs.map((pack) => (
                        <div
                            key={pack.id}
                            className={`relative bg-white rounded-3xl p-8 border-2 transition-all ${pack.popular ? 'border-primary-500 shadow-xl shadow-primary-500/20 scale-105 z-10' : 'border-slate-200 shadow-md hover:border-primary-300'}`}
                        >
                            {pack.popular && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary-500 text-white px-4 py-1 rounded-full text-sm font-bold shadow-md uppercase tracking-wider">
                                    Mais Popular
                                </div>
                            )}

                            <div className="text-center mb-6">
                                <h3 className="text-xl font-bold text-slate-900">{pack.title}</h3>
                                <p className="text-slate-500 text-sm mt-2 h-10">{pack.desc}</p>
                            </div>

                            <div className="text-center mb-8 bg-slate-50 py-4 rounded-2xl border border-slate-100">
                                <div className="flex items-center justify-center gap-2 mb-1">
                                    <Coins size={24} className="text-primary-500" />
                                    <span className="text-4xl font-black text-slate-900">{pack.credits}</span>
                                </div>
                                <span className="text-slate-500 font-medium">Créditos IA</span>
                            </div>

                            <div className="flex justify-center items-end gap-1 mb-6">
                                <span className="text-2xl font-bold text-slate-900">R$</span>
                                <span className="text-5xl font-black text-slate-900 leading-none">{pack.price.toFixed(2).split('.')[0]}</span>
                                <span className="text-2xl font-bold text-slate-900 mb-1">,{pack.price.toFixed(2).split('.')[1]}</span>
                            </div>

                            <button
                                onClick={() => handleBuy(pack)}
                                disabled={loadingPack === pack.id}
                                className={`w-full py-4 px-6 rounded-xl font-bold text-lg transition-all shadow-md flex items-center justify-center gap-2 ${pack.popular ? 'bg-primary-600 text-white hover:bg-primary-700 shadow-primary-600/30' : 'bg-slate-900 text-white hover:bg-slate-800'} ${loadingPack === pack.id ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {loadingPack === pack.id ? (
                                    <>
                                        <Loader2 size={20} className="animate-spin" /> Processando...
                                    </>
                                ) : (
                                    <>
                                        <Receipt size={20} /> Comprar Agora
                                    </>
                                )}
                            </button>

                            <p className="text-center text-xs text-slate-400 mt-4 flex justify-center items-center gap-1">
                                Pagamento seguro via PIX/Cartão
                            </p>
                        </div>
                    ))}
                </div>
            </main>
        </div>
    );
}
