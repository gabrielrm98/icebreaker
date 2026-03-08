import { Mail, Lock, User, UserPlus, AlertCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { supabase } from '../lib/supabase';

export default function Register() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState({ email: '', password: '', confirm: '' });
    const [passwordMatchError, setPasswordMatchError] = useState(false);
    const [requestError, setRequestError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    const validateEmail = (email: string) => {
        return String(email)
            .toLowerCase()
            .match(
                /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
            );
    };

    const validatePasswordStrength = (password: string) => {
        if (password.length < 8) return 'A senha deve ter no mínimo 8 caracteres.';
        if (!/[A-Z]/.test(password)) return 'A senha deve conter uma letra maiúscula.';
        if (!/[a-z]/.test(password)) return 'A senha deve conter uma letra minúscula.';
        if (!/[0-9]/.test(password)) return 'A senha deve conter um número.';
        return '';
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({ email: '', password: '', confirm: '' });
        setPasswordMatchError(false);
        setRequestError(null);

        let hasErrors = false;
        const newErrors = { email: '', password: '', confirm: '' };

        if (!validateEmail(email)) {
            newErrors.email = 'Insira um e-mail válido.';
            hasErrors = true;
        }

        const passwordError = validatePasswordStrength(password);
        if (passwordError) {
            newErrors.password = passwordError;
            hasErrors = true;
        }

        if (password !== confirmPassword) {
            setPasswordMatchError(true);
            hasErrors = true;
        }

        if (hasErrors) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);

        // Usando Supabase para cadastro
        const { data, error } = await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                    full_name: name,
                }
            }
        });

        setIsLoading(false);

        if (error) {
            setRequestError(error.message);
            return;
        }

        // Se der certo, envia pra home ou auto-loga
        if (data.user) {
            navigate('/app');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8 selection:bg-primary-100 selection:text-primary-700 font-sans">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <Link to="/" className="flex items-center justify-center gap-2 mb-8 group">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-primary-700 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30 group-hover:scale-105 transition-transform">
                        IB
                    </div>
                    <span className="font-bold text-2xl tracking-tight text-slate-900">IceBreaker</span>
                </Link>
                <h2 className="mt-6 text-center text-3xl font-extrabold text-slate-900">
                    Crie sua conta
                </h2>
                <p className="mt-2 text-center text-sm text-slate-600">
                    Já tem uma conta?{' '}
                    <Link to="/login" className="font-medium text-primary-600 hover:text-primary-500 transition-colors">
                        Faça login aqui
                    </Link>
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-xl shadow-slate-200/50 sm:rounded-3xl sm:px-10 border border-slate-100">
                    <form className="space-y-6" onSubmit={handleRegister}>
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-slate-700">
                                Nome completo
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <User className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    required
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="block w-full pl-10 pr-3 py-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 sm:text-sm transition-all text-slate-900"
                                    placeholder="João Silva"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-slate-700">
                                Endereço de E-mail
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Mail className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    value={email}
                                    onChange={(e) => {
                                        setEmail(e.target.value);
                                        if (errors.email) setErrors({ ...errors, email: '' });
                                    }}
                                    className={`block w-full pl-10 pr-3 py-3 border ${errors.email ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-slate-300 focus:ring-primary-500 focus:border-primary-500'} rounded-xl focus:outline-none focus:ring-2 sm:text-sm transition-all text-slate-900`}
                                    placeholder="voce@exemplo.com"
                                />
                            </div>
                            {errors.email && <p className="mt-2 text-sm text-red-600">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                                Senha
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={password}
                                    onChange={(e) => {
                                        setPassword(e.target.value);
                                        if (errors.password) setErrors({ ...errors, password: '' });
                                    }}
                                    className={`block w-full pl-10 pr-3 py-3 border ${errors.password ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-slate-300 focus:ring-primary-500 focus:border-primary-500'} rounded-xl focus:outline-none focus:ring-2 sm:text-sm transition-all text-slate-900`}
                                    placeholder="Mínimo 8 caracteres"
                                />
                            </div>
                            {errors.password && <p className="mt-2 text-sm text-red-600">{errors.password}</p>}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="block text-sm font-medium text-slate-700">
                                Confirmar Senha
                            </label>
                            <div className="mt-1 relative rounded-md shadow-sm">
                                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                    <Lock className="h-5 w-5 text-slate-400" />
                                </div>
                                <input
                                    id="confirmPassword"
                                    name="confirmPassword"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    value={confirmPassword}
                                    onChange={(e) => {
                                        setConfirmPassword(e.target.value);
                                        if (errors.confirm) setErrors({ ...errors, confirm: '' });
                                    }}
                                    className={`block w-full pl-10 pr-3 py-3 border ${errors.confirm ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-slate-300 focus:ring-primary-500 focus:border-primary-500'} rounded-xl focus:outline-none focus:ring-2 sm:text-sm transition-all text-slate-900`}
                                    placeholder="Confirme sua senha"
                                />
                            </div>
                            {passwordMatchError && (
                                <p className="text-red-500 text-xs mt-1 pl-1 flex items-center gap-1">
                                    <AlertCircle size={12} />
                                    As senhas não coincidem.
                                </p>
                            )}
                        </div>

                        {requestError && (
                            <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-200 flex items-start gap-3 mt-4">
                                <AlertCircle className="shrink-0 mt-0.5" size={20} />
                                <div className="text-sm font-medium">Erro ao criar conta: {requestError}</div>
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className={`w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-xl shadow-md shadow-primary-600/20 text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 transition-all ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
                            >
                                {isLoading ? 'Criando Conta...' : (
                                    <>
                                        <UserPlus size={20} />
                                        Criar Conta
                                    </>
                                )}
                            </button>
                        </div>
                    </form>

                    <div className="mt-6">
                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <div className="w-full border-t border-slate-200" />
                            </div>
                            <div className="relative flex justify-center text-sm">
                                <span className="px-2 bg-white text-slate-500">Ao assinar, você concorda com nossos</span>
                            </div>
                        </div>

                        <div className="mt-6 flex justify-center gap-4 text-xs">
                            <Link to="/termos" className="font-medium text-slate-600 hover:text-primary-600 transition-colors">
                                Termos de Uso
                            </Link>
                            <span className="text-slate-300">|</span>
                            <Link to="/privacidade" className="font-medium text-slate-600 hover:text-primary-600 transition-colors">
                                Privacidade
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
