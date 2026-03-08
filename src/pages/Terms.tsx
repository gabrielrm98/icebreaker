import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Terms() {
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
                <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 mb-8">Termos de Uso</h1>

                <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
                    <p>
                        Bem-vindo aos Termos de Uso do IceBreaker. Ao acessar e utilizar o nosso aplicativo e website, você concorda em cumprir e sujeitar-se aos seguintes termos e condições de uso.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">1. Aceitação dos Termos</h2>
                    <p>
                        Ao utilizar o IceBreaker, você concorda em ficar vinculado a estes Termos de Uso. Se você não concordar com alguma parte destes termos, não deverá acessar nem utilizar o serviço.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">2. O Serviço</h2>
                    <p>
                        O IceBreaker é uma ferramenta avançada baseada em Inteligência Artificial que visa ajudar na criação de abridores (mensagens) sugestivas e contextualizadas com base nas imagens e textos fornecidos pelo usuário. Não garantimos a eficácia das mensagens e os usuários são responsáveis pela forma e para quem enviam.
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">3. Conduta do Usuário</h2>
                    <p>
                        Você concorda em utilizar o serviço de forma responsável e respeitosa. É estritamente proibido:
                    </p>
                    <ul className="list-disc pl-6 space-y-2">
                        <li>Enviar ou submeter imagens ou textos contendo nudez, violência, assédio ou qualquer conteúdo ilegal.</li>
                        <li>Utilizar o aplicativo para práticas de spam ou importunação de terceiros.</li>
                        <li>Tentar violar a segurança do sistema ou utilizar métodos de engenharia reversa no serviço.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">4. Planos e Assinaturas</h2>
                    <p>
                        Os pagamentos realizados para adquirir planos de créditos são processados de forma segura e só estão sujeitos a reembolso de acordo com as leis do Código de Defesa do Consumidor. A quantidade de créditos e suas funcionalidades variam dependendo do plano adquirido pelo usuário (Básico, Pro, Premium).
                    </p>

                    <h2 className="text-2xl font-bold text-slate-900 mt-10 mb-4">5. Modificações dos Termos</h2>
                    <p>
                        Reservamo-nos o direito de atualizar ou modificar as condições de uso a qualquer momento sem aviso prévio. Seu uso continuado do serviço após essas alterações constituirá seu reconhecimento e aceitação de seguir os termos modificados.
                    </p>
                </div>
            </main>
        </div>
    );
}
