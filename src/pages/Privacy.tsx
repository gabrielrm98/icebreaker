import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Privacy() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700">
            <header className="bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-slate-600 hover:text-primary-600 transition-colors font-medium">
                        <ArrowLeft size={20} />
                        Voltar ao Início
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold shadow-sm">
                            IB
                        </div>
                    </div>
                </div>
            </header>

            <main className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-8">Política de Privacidade</h1>

                <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
                    <p>
                        A sua privacidade é extremamente importante para nós no IceBreaker. Esta política de privacidade documenta os tipos de informações pessoais que coletamos e como são utilizadas por nós.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Coleta de Informações</h2>
                    <p>
                        Podemos coletar as seguintes informações:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li><strong>Mídia submetida:</strong> Prints de stories, fotos ou imagens que você envia voluntariamente para análise pela Inteligência Artificial.</li>
                        <li><strong>E-mail e Dados de Contato:</strong> Caso você crie uma conta ou assine um de nossos planos.</li>
                        <li><strong>Uso do Aplicativo:</strong> Funcionalidades clicadas, erros e diagnósticos para sempre melhorarmos nossa ferramenta.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. Como Protegemos Suas Imagens</h2>
                    <p>
                        <strong>Nós não armazenamos as imagens alheias processadas permanentemente.</strong> Todas as imagens ou capturas de tela enviadas para a plataforma são enviadas a IA para gerar os textos utilizando conexão segura criptografada (SSL) e em seguida são descartadas do nosso armazenamento principal para proteger a privacidade de todos os envolvidos. O sigilo de suas interações e interesses é garantido.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Compartilhamento com Terceiros</h2>
                    <p>
                        Apenas compartilhamos informações com fornecedores de serviços confiáveis necessários para o funcionamento contínuo de nossa aplicação, como serviços de nossa API de Inteligência Artificial e nossa provedora de pagamentos. Não vendemos e não repassamos informações sensíveis de usuários para redes de anúncios externas sem consentimento.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Alterações e Contato</h2>
                    <p>
                        Nós poderemos atualizar esse documento de tempos em tempos para refletir mudanças regulamentares de compliance à Lei Geral de Proteção de Dados (LGPD).
                        A qualquer dúvida ligada sobre como seus dados são manuseados você pode enviar uma mensagem em nossa área de contato e solicitaremos a remoção dos mesmos de acordo com seus direitos como usuário.
                    </p>
                </div>
            </main>
        </div>
    );
}
