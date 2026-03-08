import { ArrowLeft, Mail, MessageSquare, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Contact() {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700 flex flex-col">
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

            <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 w-full">
                <div className="max-w-3xl mx-auto text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
                        Fale Conosco
                    </h1>
                    <p className="text-xl text-slate-600 font-light">
                        Tem alguma dúvida, encontrou um bug ou tem uma sugestão para o IceBreaker? Nossa equipe está pronta para te atender o mais rápido possível!
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Form */}
                    <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl shadow-slate-200/50">
                        <h2 className="text-2xl font-bold mb-6">Envie uma mensagem</h2>
                        <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Seu Nome</label>
                                <input
                                    type="text"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                    placeholder="Ex: João da Silva"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Seu E-mail</label>
                                <input
                                    type="email"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all"
                                    placeholder="joao@exemplo.com"
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Mensagem</label>
                                <textarea
                                    rows={4}
                                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-primary-500 focus:border-primary-500 outline-none transition-all resize-none"
                                    placeholder="Como podemos te ajudar hoje?"
                                ></textarea>
                            </div>
                            <button
                                type="submit"
                                className="w-full py-4 bg-primary-600 hover:bg-primary-700 text-white rounded-xl font-bold transition-all shadow-md"
                            >
                                Enviar Mensagem
                            </button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div className="flex flex-col justify-center space-y-8">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <Mail size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">E-mail de Suporte</h3>
                                <p className="text-slate-600">Nossa equipe responde em até 24 horas úteis.</p>
                                <a href="mailto:suporte@icebreaker.com.br" className="text-primary-600 font-medium hover:underline block mt-1">suporte@icebreaker.com.br</a>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <MessageSquare size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">Dúvidas Frequentes</h3>
                                <p className="text-slate-600">Acesse nossa central de ajuda interativa no App.</p>
                                <span className="text-emerald-600 font-medium cursor-pointer hover:underline block mt-1">Chatbot 24/7 disponível</span>
                            </div>
                        </div>

                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                                <MapPin size={24} />
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-1">Nossa Equipe</h3>
                                <p className="text-slate-600">Desenvolvido com 💛 por criadores no Brasil.</p>
                                <span className="text-amber-600 font-medium block mt-1">São Paulo, SP - Edifício Tech Center</span>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
