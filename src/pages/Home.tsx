import { ArrowRight, MessageCircle, Sparkles, Shield, Star, Smartphone, Download, Menu, X, Check, Brain, MessageSquare, LogIn, LogOut } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, signOut } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-primary-100 selection:text-primary-700">
      {/* Navbar */}
      <nav className="fixed w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-md border-b border-slate-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
                IB
              </div>
              <span className="font-bold text-xl tracking-tight text-slate-900">IceBreaker</span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Recursos</a>
              <a href="#how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Como funciona</a>
              <a href="#pricing" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Preços</a>
              <a href="#testimonials" className="text-sm font-medium text-slate-600 hover:text-primary-600 transition-colors">Depoimentos</a>

              <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
                {user ? (
                  <>
                    <span className="text-sm text-slate-500 font-medium truncate max-w-[150px]">{user.email}</span>
                    <Link
                      to="/app"
                      className="text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 px-4 py-2 rounded-full transition-all shadow-sm"
                    >
                      Ir para o App
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="text-slate-400 hover:text-red-500 transition-colors p-2"
                      title="Sair"
                    >
                      <LogOut size={18} />
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    className="text-sm font-bold text-slate-900 hover:text-primary-600 transition-colors flex items-center gap-2"
                  >
                    <LogIn size={18} />
                    Entrar
                  </Link>
                )}
              </div>
            </div>

            {/* Mobile Nav Toggle */}
            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900 p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Nav Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-slate-100 absolute w-full">
            <div className="px-4 pt-2 pb-6 space-y-4 shadow-xl shadow-slate-900/5">
              <a href="#features" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-primary-600">Recursos</a>
              <a href="#how-it-works" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-primary-600">Como funciona</a>
              <a href="#pricing" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-primary-600">Preços</a>
              <a href="#testimonials" onClick={() => setIsMenuOpen(false)} className="block text-base font-medium text-slate-600 hover:text-primary-600">Depoimentos</a>
              <div className="pt-4 border-t border-slate-100 flex flex-col gap-4">
                {user ? (
                  <>
                    <div className="px-4 py-2 bg-slate-50 rounded-lg text-sm text-slate-600 font-medium truncate">
                      Logado como: {user.email}
                    </div>
                    <Link
                      to="/app"
                      className="w-full bg-primary-600 hover:bg-primary-700 text-white px-5 py-3 rounded-xl text-base font-bold transition-all shadow-sm flex items-center justify-center"
                    >
                      Ir para o App
                    </Link>
                    <button
                      onClick={() => { setIsMenuOpen(false); handleLogout(); }}
                      className="w-full bg-white border border-slate-200 text-red-600 hover:bg-red-50 px-5 py-3 rounded-xl text-base font-medium transition-all shadow-sm flex items-center justify-center gap-2"
                    >
                      <LogOut size={20} />
                      Sair da Conta
                    </button>
                  </>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setIsMenuOpen(false)}
                    className="w-full bg-white border border-slate-200 text-slate-900 px-5 py-3 rounded-xl text-base font-medium transition-all shadow-sm flex items-center justify-center gap-2"
                  >
                    <LogIn size={20} />
                    Entrar na Conta
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary-100 rounded-full blur-[120px] opacity-60 translate-x-1/3 -translate-y-1/4"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-sky-100 rounded-full blur-[100px] opacity-60 -translate-x-1/3 translate-y-1/4"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">

            <div className="text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6 text-sm font-medium text-slate-600">
                <Sparkles size={16} className="text-primary-500" />
                <span>O App nº 1 para conversas</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 mb-6 leading-[1.1]">
                Quebre o gelo <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-sky-500">
                  naturalmente.
                </span>
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
                Nunca mais fique sem assunto. O IceBreaker fornece contextos, perguntas criativas e jogos interativos para transformar silêncios constrangedores em conexões inesquecíveis.
              </p>

              <div className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
                <button className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-semibold transition-all shadow-lg shadow-slate-900/20 hover:-translate-y-0.5">
                  <Download size={20} />
                  Baixar Grátis
                </button>
                <a href="#how-it-works" className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-2xl font-semibold transition-all hover:border-slate-300">
                  Ver como funciona
                  <ArrowRight size={20} className="text-slate-400" />
                </a>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-4 text-sm text-slate-500">
                <div className="flex -space-x-3">
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/100?img=1" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/100?img=2" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/100?img=3" alt="User" />
                  <img className="w-10 h-10 rounded-full border-2 border-white object-cover" src="https://i.pravatar.cc/100?img=4" alt="User" />
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                    +2k
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex text-amber-400">
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                    <Star size={16} fill="currentColor" />
                  </div>
                  <span>Amado por 10.000+ usuários</span>
                </div>
              </div>
            </div>

            {/* Hero Mockup */}
            <div className="relative mx-auto w-full max-w-[320px] lg:max-w-none lg:w-auto flex justify-center perspective-1000">
              <div className="relative w-[280px] h-[580px] bg-slate-900 rounded-[2.5rem] p-3 shadow-2xl shadow-primary-900/20 border border-slate-800 rotate-y-[-10deg] rotate-x-[5deg] hover:rotate-0 transition-transform duration-700 ease-out z-10">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>
                <div className="w-full h-full bg-white rounded-[2rem] overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-50 to-white flex flex-col p-6">
                    <div className="mt-8 space-y-4">
                      <div className="w-full h-32 bg-white rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-center items-center p-4">
                        <MessageCircle className="text-primary-500 mb-2" size={24} />
                        <p className="text-center font-medium text-slate-800 text-sm">Qual foi o maior desafio que você superou este ano?</p>
                      </div>
                      <div className="w-full h-12 bg-primary-600 rounded-xl flex items-center justify-center text-white font-medium text-sm shadow-md shadow-primary-600/30">
                        Gerar nova pergunta
                      </div>
                      <div className="space-y-3 mt-8">
                        <div className="w-full h-8 bg-slate-100 rounded-full"></div>
                        <div className="w-3/4 h-8 bg-slate-100 rounded-full"></div>
                        <div className="w-5/6 h-8 bg-slate-100 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-sky-200 rounded-full blur-[80px] opacity-50 z-0"></div>
            </div>

          </div>
        </div>
      </section>

      {/* How it Works Section (Moved from separate page) */}
      <section id="how-it-works" className="py-24 bg-slate-50 relative border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20 max-w-3xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-slate-200 shadow-sm mb-6 text-sm font-medium text-slate-600">
              <Sparkles size={16} className="text-primary-500" />
              <span>Simples e Direto</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-900 mb-6">
              Como o IceBreaker <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-sky-500">funciona?</span>
            </h2>
            <p className="text-xl text-slate-600 font-light">
              Esqueça o "Oi, tudo bem?". Nossa Inteligência Artificial analisa a foto e te entrega a mensagem perfeita para chamar a atenção dela logo de cara.
            </p>
          </div>

          {/* Steps */}
          <div className="space-y-16 max-w-5xl mx-auto">
            {/* Step 1 */}
            <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-16">
              <div className="w-full md:w-1/2 order-2 md:order-1 flex justify-center">
                <div className="relative w-[260px] h-[520px] bg-slate-900 rounded-[2.5rem] p-2 shadow-2xl shadow-slate-300 border border-slate-800 z-10 group transition-transform duration-500 hover:-translate-y-2">
                  {/* Notch */}
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-900 rounded-b-xl z-20"></div>

                  {/* Screen content */}
                  <div className="w-full h-full bg-slate-800 rounded-[2rem] overflow-hidden relative">
                    <img
                      src="https://images.unsplash.com/photo-1534361960057-19889db9621e?auto=format&fit=crop&q=80&w=600&h=1200"
                      alt="Cachorro na praia"
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                    />

                    {/* Overlay do topo (barra de progresso e perfil) */}
                    <div className="absolute top-0 inset-x-0 p-4 pt-8 bg-gradient-to-b from-black/60 to-transparent z-10">
                      <div className="flex gap-1 mb-3">
                        <div className="h-0.5 bg-white rounded-full flex-1 shadow-sm"></div>
                        <div className="h-0.5 bg-white/40 rounded-full flex-1 shadow-sm"></div>
                        <div className="h-0.5 bg-white/40 rounded-full flex-1 shadow-sm"></div>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full border border-white p-0.5 shadow-sm">
                          <img src="https://i.pravatar.cc/100?img=9" className="w-full h-full rounded-full object-cover" alt="User" />
                        </div>
                        <span className="text-white text-sm font-semibold tracking-wide drop-shadow-md">marina.silva</span>
                        <span className="text-white/80 text-xs ml-1 drop-shadow-md">2h</span>
                      </div>
                    </div>

                    {/* Overlay da base (campo de envio) */}
                    <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10">
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-10 rounded-full border border-white/40 bg-black/20 backdrop-blur-md flex items-center px-4 shadow-inner">
                          <span className="text-white/80 text-sm font-light">Enviar mensagem...</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">1</div>
                <h3 className="text-3xl font-bold mb-4">Envie o Print do Story</h3>
                <p className="text-lg text-slate-600 font-light">
                  Tirou print daquele story interessante que ela postou? Pode ser a foto de um lugar, de estimação ou selfie. Basta fazer o upload da imagem no aplicativo.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-16">
              <div className="w-full md:w-1/2">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">2</div>
                <h3 className="text-3xl font-bold mb-4">A IA Analisa os Detalhes</h3>
                <p className="text-lg text-slate-600 font-light">
                  Em segundos, nossa inteligência artificial avançada lê a imagem e identifica os elementos principais, o clima, o contexto e até pequenos detalhes que passaram despercebidos.
                </p>
              </div>
              <div className="w-full md:w-1/2">
                <div className="bg-slate-900 p-8 rounded-[2rem] shadow-2xl shadow-primary-900/20 flex flex-col items-center justify-center aspect-video relative overflow-hidden">
                  <Brain size={80} className="text-primary-500 animate-pulse" />
                  <div className="mt-6 flex flex-wrap gap-2 justify-center">
                    <span className="px-3 py-1 bg-slate-800 text-sky-400 rounded-full text-xs font-semibold">📍 Parque</span>
                    <span className="px-3 py-1 bg-slate-800 text-sky-400 rounded-full text-xs font-semibold">🐶 Poodle</span>
                    <span className="px-3 py-1 bg-slate-800 text-sky-400 rounded-full text-xs font-semibold">☀️ Dia Ensolarado</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex flex-col md:flex-row items-center gap-8 lg:gap-16">
              <div className="w-full md:w-1/2 order-2 md:order-1">
                <div className="bg-primary-500 p-8 rounded-[2rem] shadow-xl shadow-primary-500/30 text-white flex flex-col justify-center aspect-video relative overflow-hidden">
                  <MessageSquare size={32} className="text-white/80 mb-6" />
                  <div className="space-y-4">
                    <div className="bg-white text-slate-800 p-4 rounded-2xl rounded-tr-sm shadow-sm font-medium">
                      "Ele parece ser super dócil! Qual o nome dele? Estava precisando de um pouco de parque hoje também haha"
                    </div>
                    <div className="bg-white/10 p-4 rounded-2xl rounded-tr-sm backdrop-blur border border-white/20">
                      "Essas árvores ao fundo entregam que é um lugar com bastante natureza... Vou adivinhar: Ibirapuera?"
                    </div>
                  </div>
                </div>
              </div>
              <div className="w-full md:w-1/2 order-1 md:order-2">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center font-bold text-xl mb-6">3</div>
                <h3 className="text-3xl font-bold mb-4">Escolha seu Abridor</h3>
                <p className="text-lg text-slate-600 font-light">
                  O IceBreaker te entrega várias opções de "abridores" — frases prontas, criativas e que puxam assunto de forma natural. É só copiar, enviar e ver a conversa fluir!
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Tudo que você precisa para se conectar</h2>
            <p className="text-lg text-slate-600 font-light">
              Nossos recursos foram desenhados com base em psicologia comportamental para facilitar interações significativas com qualquer pessoa.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <MessageCircle size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Tópicos Inteligentes</h3>
              <p className="text-slate-600 font-light leading-relaxed">
                Mais de 5.000 perguntas curadas e categorizadas por situação: encontros, networking, amigos ou conversas profundas.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50">
              <div className="w-14 h-14 bg-primary-100 text-primary-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Smartphone size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Jogos Interativos</h3>
              <p className="text-slate-600 font-light leading-relaxed">
                Minigames projetados para reduzir a tensão inicial e colocar todo mundo no mesmo clima rapidamente.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-transparent hover:border-slate-200 transition-all duration-300 hover:shadow-xl hover:shadow-slate-200/50">
              <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield size={28} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Ambiente Seguro</h3>
              <p className="text-slate-600 font-light leading-relaxed">
                Filtros de privacidade onde você controla que tipo de assunto deseja abordar, sem surpresas desagradáveis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-slate-50 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">Escolha o plano ideal para você</h2>
            <p className="text-lg text-slate-600 font-light">
              Comece a quebrar o gelo hoje mesmo. Compre créditos e tenha acesso a perguntas e jogos exclusivos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Plan 1 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Básico</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900">R$ 9,90</span>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 mb-6 ring-1 ring-slate-100 flex items-center justify-center">
                <span className="text-lg font-bold text-primary-600">10 Créditos</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-600">
                  <Check size={20} className="text-primary-500 flex-shrink-0" />
                  <span>Acesso a perguntas básicas</span>
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check size={20} className="text-primary-500 flex-shrink-0" />
                  <span>Modo offline</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold transition-all bg-primary-50 text-primary-700 hover:bg-primary-100 mt-auto">
                Escolher Plano
              </button>
            </div>

            {/* Plan 2 */}
            <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 shadow-xl shadow-slate-900/20 transform md:-translate-y-4 flex flex-col relative overflow-hidden">
              <div className="absolute top-0 right-0 py-1 px-4 bg-primary-500 text-white text-xs font-bold rounded-bl-lg">
                MAIS POPULAR
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Pro</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-white">R$ 27,90</span>
              </div>
              <div className="bg-slate-800/80 rounded-2xl p-4 mb-6 ring-1 ring-slate-700 flex items-center justify-center">
                <span className="text-lg font-bold text-sky-400">30 Créditos</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-300">
                  <Check size={20} className="text-sky-400 flex-shrink-0" />
                  <span>Todas as perguntas liberadas</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check size={20} className="text-sky-400 flex-shrink-0" />
                  <span>Jogos interativos</span>
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <Check size={20} className="text-sky-400 flex-shrink-0" />
                  <span>Suporte prioritário</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold transition-all bg-primary-500 text-white hover:bg-primary-600 shadow-lg shadow-primary-500/25 mt-auto">
                Escolher Plano
              </button>
            </div>

            {/* Plan 3 */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-primary-200 transition-all duration-300 flex flex-col">
              <h3 className="text-xl font-bold text-slate-900 mb-2">Premium</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-4xl font-extrabold text-slate-900">R$ 87,90</span>
              </div>
              <div className="bg-slate-50 rounded-2xl p-4 mb-6 ring-1 ring-slate-100 flex items-center justify-center">
                <span className="text-lg font-bold text-primary-600">100 Créditos</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-slate-600">
                  <Check size={20} className="text-primary-500 flex-shrink-0" />
                  <span>Tudo do plano Pro</span>
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check size={20} className="text-primary-500 flex-shrink-0" />
                  <span>Criar próprias perguntas</span>
                </li>
                <li className="flex items-center gap-3 text-slate-600">
                  <Check size={20} className="text-primary-500 flex-shrink-0" />
                  <span>Acesso vitalício aos jogos</span>
                </li>
              </ul>
              <button className="w-full py-4 rounded-xl font-bold transition-all bg-primary-50 text-primary-700 hover:bg-primary-100 mt-auto">
                Escolher Plano
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">O que dizem sobre o IceBreaker</h2>
            <p className="text-lg text-slate-600 font-light">
              Histórias reais de pessoas que transformaram suas interações depois de começar a usar o nosso app.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Testimonial 1 */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-amber-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 font-medium mb-8 leading-relaxed">
                "Eu sempre travava na hora de mandar a primeira mensagem. Com o IceBreaker, enviei o print do story e foi certeiro na frase. Começamos a conversar na mesma hora!"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" src="https://i.pravatar.cc/150?img=11" alt="Usuário 1" />
                <div>
                  <h4 className="font-bold text-slate-900">Lucas M.</h4>
                  <span className="text-sm text-slate-500">Plano Pro</span>
                </div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-amber-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 font-medium mb-8 leading-relaxed">
                "Não é só para encontros! Testei no LinkedIn submetendo o post de um recrutador. O app gerou uma mensagem criativa que fez o recrutador me responder muito rápido."
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" src="https://i.pravatar.cc/150?img=5" alt="Usuário 2" />
                <div>
                  <h4 className="font-bold text-slate-900">Camila T.</h4>
                  <span className="text-sm text-slate-500">Plano Premium</span>
                </div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 relative shadow-sm hover:shadow-md transition-shadow">
              <div className="flex text-amber-400 mb-6">
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
                <Star size={20} fill="currentColor" />
              </div>
              <p className="text-slate-700 font-medium mb-8 leading-relaxed">
                "Cara, a ideia de ler a imagem com Inteligência Artificial muda tudo. O app achou uns detalhes na foto que nem eu tinha visto para puxar assunto. Superou a expectativa!"
              </p>
              <div className="flex items-center gap-4 mt-auto">
                <img className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover" src="https://i.pravatar.cc/150?img=12" alt="Usuário 3" />
                <div>
                  <h4 className="font-bold text-slate-900">Rafael S.</h4>
                  <span className="text-sm text-slate-500">Plano Pro</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600 rounded-full blur-[150px] opacity-20"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl lg:text-5xl font-bold text-white mb-6">Pronto para transformar suas conversas?</h2>
          <p className="text-xl text-slate-300 mb-10 font-light max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que já superaram a timidez e descobriram o poder de uma boa conversa.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="px-8 py-4 bg-primary-500 hover:bg-primary-600 text-white rounded-2xl font-bold transition-all shadow-lg shadow-primary-500/25 inline-flex items-center justify-center gap-2">
              <Download size={20} />
              Baixar para iOS
            </button>
            <button className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm rounded-2xl font-bold transition-all border border-white/10 inline-flex items-center justify-center gap-2">
              <Download size={20} />
              Baixar para Android
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-50 border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold">
              IB
            </div>
            <span className="font-bold text-lg text-slate-900">IceBreaker</span>
          </div>
          <div className="flex gap-6 text-sm text-slate-500">
            <Link to="/termos" className="hover:text-primary-600 transition-colors">Termos</Link>
            <Link to="/privacidade" className="hover:text-primary-600 transition-colors">Privacidade</Link>
            <Link to="/contato" className="hover:text-primary-600 transition-colors">Contato</Link>
          </div>
          <p className="text-sm text-slate-400">
            © 2026 IceBreaker App. Todos os direitos reservados.
          </p>
        </div>
      </footer>


    </div>
  );
}

export default Home;
