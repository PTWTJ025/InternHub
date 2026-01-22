'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import { Eye, EyeOff, Globe, Rocket } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

type Locale = 'th' | 'en';

export default function LoginPage() {
    const t = useTranslations('login');
    const tCommon = useTranslations('common');
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [currentLocale, setCurrentLocale] = useState<Locale>('th');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isPageLoading, setIsPageLoading] = useState(true);

    useEffect(() => {
        const match = document.cookie.match(/locale=([^;]+)/);
        if (match) {
            setCurrentLocale(match[1] as Locale);
        }

        // Simulate page loading
        const timer = setTimeout(() => {
            setIsPageLoading(false);
        }, 500);

        return () => clearTimeout(timer);
    }, []);

    const switchLanguage = () => {
        const newLocale: Locale = currentLocale === 'th' ? 'en' : 'th';
        document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
        setCurrentLocale(newLocale);
        window.location.reload();
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await response.json();

            if (!response.ok) {
                // Show error message from backend
                setError(data.error || t('loginFailed'));
                setIsLoading(false);
                return;
            }

            // Login successful
            if (data.success) {
                // Redirect to dashboard
                router.push('/dashboard');
            } else {
                setError(t('loginFailed'));
                setIsLoading(false);
            }
        } catch (err) {
            console.error('Login error:', err);
            setError(t('networkError'));
            setIsLoading(false);
        }
    };

    // Loading skeleton
    if (isPageLoading) {
        return (
            <div
                className="min-h-screen flex flex-col"
                style={{
                    background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #dbeafe 100%)'
                }}
            >
                {/* Language Switcher Skeleton */}
                <div className="absolute top-6 right-6 z-50">
                    <div className="w-20 h-10 bg-gray-200 rounded-full animate-pulse"></div>
                </div>

                <main className="flex-grow flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 lg:px-20 py-20 lg:py-24 gap-8 lg:gap-16">
                    {/* Left Side Skeleton */}
                    <div className="flex-1 max-w-xl text-center lg:text-left">
                        <div className="space-y-4 mb-8">
                            <div className="h-12 bg-gray-200 rounded-lg animate-pulse w-3/4"></div>
                            <div className="h-12 bg-gray-200 rounded-lg animate-pulse w-2/3"></div>
                        </div>
                        <div className="space-y-3 mb-8">
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-full"></div>
                            <div className="h-6 bg-gray-200 rounded animate-pulse w-5/6"></div>
                        </div>
                        <div className="h-14 bg-gray-200 rounded-full animate-pulse w-48"></div>
                    </div>

                    {/* Right Side - Form Skeleton */}
                    <div className="w-full max-w-md">
                        <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
                            <div className="space-y-5">
                                <div className="h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                                <div className="h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                                <div className="flex justify-between">
                                    <div className="h-5 bg-gray-200 rounded animate-pulse w-24"></div>
                                    <div className="h-5 bg-gray-200 rounded animate-pulse w-24"></div>
                                </div>
                                <div className="h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                                <div className="h-px bg-gray-200"></div>
                                <div className="h-14 bg-gray-200 rounded-xl animate-pulse"></div>
                            </div>
                        </div>
                    </div>
                </main>

                <footer className="py-6 text-center">
                    <div className="h-4 bg-gray-200 rounded animate-pulse w-48 mx-auto"></div>
                </footer>
            </div>
        );
    }

    return (
        <div
            className="min-h-screen flex flex-col"
            style={{
                background: 'linear-gradient(135deg, #eff6ff 0%, #ffffff 50%, #dbeafe 100%)'
            }}
        >
            {/* Language Switcher - Fixed Position */}
            <div className="absolute top-6 right-6 z-50">
                <button
                    onClick={switchLanguage}
                    className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-gray-200 
                             hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
                >
                    <Globe size={16} className="text-blue-500" />
                    <span className="text-sm font-medium text-gray-700">
                        {currentLocale === 'th' ? 'TH' : 'EN'}
                    </span>
                </button>
            </div>

            {/* Main Content */}
            <main className="flex-grow flex flex-col lg:flex-row items-center justify-center px-6 md:px-12 lg:px-20 py-20 lg:py-24 gap-8 lg:gap-16">

                {/* Left Side - Hero Section */}
                <div className="flex-1 max-w-xl text-center lg:text-left">

                    {/* Hero Title */}
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
                        {t('welcomeTitle').split(' ').slice(0, 2).join(' ')}
                        <br />
                        <span className="text-blue-500">{t('welcomeTitle').split(' ').slice(2).join(' ')}</span>
                    </h1>

                    <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                        {t('welcomeSubtitle')}
                        <br />
                        <span className="text-blue-500 font-medium">{t('platformDescription')}</span>
                    </p>

                    {/* CTA Button */}
                    <Link href="/internships">
                        <button className="px-8 py-4 border-2 border-blue-500 text-blue-500 font-semibold rounded-full
                                         hover:bg-blue-500 hover:text-white transition-all duration-300
                                         shadow-lg hover:shadow-blue-200 hover:shadow-xl">
                            {t('exploreButton')}
                        </button>
                    </Link>

                    {/* Illustration */}
                    {/* <div className="mt-12 relative hidden lg:block">
                        <div className="w-72 h-72 mx-auto lg:mx-0 relative">
                            <div className="absolute inset-0 bg-gradient-to-br from-blue-300 to-blue-400 rounded-full opacity-20 animate-pulse blur-2xl"></div>
                            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-blue-600 rounded-3xl rotate-12 flex items-center justify-center shadow-2xl shadow-blue-300">
                                    <Rocket size={64} className="text-white -rotate-12" />
                                </div>
                            </div>
                            <div className="absolute -bottom-4 left-0 w-24 h-12 bg-gradient-to-r from-gray-200 to-gray-100 rounded-full opacity-60 animate-bounce" style={{ animationDuration: '3s' }}></div>
                            <div className="absolute -bottom-2 right-8 w-20 h-10 bg-gradient-to-r from-gray-200 to-gray-100 rounded-full opacity-40 animate-bounce" style={{ animationDuration: '4s' }}></div>
                            <div className="absolute bottom-12 -right-4 w-16 h-8 bg-gradient-to-r from-blue-200 to-blue-100 rounded-full opacity-50 animate-bounce" style={{ animationDuration: '5s' }}></div>
                        </div>
                    </div> */}
                </div>

                {/* Right Side - Login Form */}
                <div className="w-full max-w-md">
                    <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
                        <form onSubmit={handleSubmit} className="space-y-5">
                            {/* Error Message */}
                            {error && (
                                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                                    {error}
                                </div>
                            )}

                            {/* Email Input */}
                            <div>
                                <div className="relative">
                                    <input
                                        type="email"
                                        placeholder={t('emailPlaceholder')}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full px-4 py-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-900
                                                 placeholder:text-gray-400
                                                 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400
                                                 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Password Input */}
                            <div>
                                <div className="relative">
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder={t('passwordPlaceholder')}
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full px-4 py-4 pr-12 rounded-xl bg-gray-50 border border-gray-200 text-gray-900
                                                 placeholder:text-gray-400
                                                 focus:outline-none focus:ring-2 focus:ring-blue-200 focus:border-blue-400
                                                 transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                                    >
                                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                                    </button>
                                </div>
                            </div>

                            {/* Remember Me & Forgot Password */}
                            <div className="flex items-center justify-between">
                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input
                                        type="checkbox"
                                        checked={rememberMe}
                                        onChange={(e) => setRememberMe(e.target.checked)}
                                        className="w-4 h-4 rounded border-gray-300 text-blue-500 focus:ring-blue-400"
                                    />
                                    <span className="text-sm text-gray-600">{t('rememberMe')}</span>
                                </label>
                                <Link href="/forgot-password" className="text-sm text-gray-600 hover:text-blue-500 transition-colors">
                                    {t('forgotPassword')}
                                </Link>
                            </div>

                            {/* Sign In Button */}
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-xl
                                         hover:from-blue-600 hover:to-blue-700 transition-all duration-200
                                         shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300
                                         active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isLoading ? 'กำลังเข้าสู่ระบบ...' : t('signIn')}
                            </button>

                            {/* Divider */}
                            <div className="flex items-center gap-4 my-6">
                                <div className="flex-1 h-px bg-gray-200"></div>
                                <span className="text-sm text-gray-400">{t('orConnectWith')}</span>
                                <div className="flex-1 h-px bg-gray-200"></div>
                            </div>

                            {/* Social Login Buttons */}
                            <div className="flex justify-center">
                                {/* Google */}
                                <button
                                    type="button"
                                    className="w-full h-14 flex items-center justify-center gap-3 rounded-xl border border-gray-200 
                                             bg-white hover:bg-gray-50 transition-all shadow-sm hover:shadow-md"
                                >
                                    <svg viewBox="0 0 24 24" className="w-6 h-6">
                                        <path fill="#EA4335" d="M5.26620003,9.76452941 C6.19878754,6.93863203 8.85444915,4.90909091 12,4.90909091 C13.6909091,4.90909091 15.2181818,5.50909091 16.4181818,6.49090909 L19.9090909,3 C17.7818182,1.14545455 15.0545455,0 12,0 C7.27006974,0 3.1977497,2.69829785 1.23999023,6.65002441 L5.26620003,9.76452941 Z" />
                                        <path fill="#34A853" d="M16.0407269,18.0125889 C14.9509167,18.7163016 13.5660892,19.0909091 12,19.0909091 C8.86648613,19.0909091 6.21911939,17.076871 5.27698177,14.2678769 L1.23746264,17.3349879 C3.19279051,21.2936293 7.26500293,24 12,24 C14.9328362,24 17.7353462,22.9573905 19.834192,20.9995801 L16.0407269,18.0125889 Z" />
                                        <path fill="#4A90E2" d="M19.834192,20.9995801 C22.0291676,18.9520994 23.4545455,15.903663 23.4545455,12 C23.4545455,11.2909091 23.3454545,10.5272727 23.1818182,9.81818182 L12,9.81818182 L12,14.4545455 L18.4363636,14.4545455 C18.1187732,16.013626 17.2662994,17.2212117 16.0407269,18.0125889 L19.834192,20.9995801 Z" />
                                        <path fill="#FBBC05" d="M5.27698177,14.2678769 C5.03832634,13.556323 4.90909091,12.7937589 4.90909091,12 C4.90909091,11.2182781 5.03443647,10.4668121 5.26620003,9.76452941 L1.23999023,6.65002441 C0.43658717,8.26043162 0,10.0753848 0,12 C0,13.9195484 0.444780743,15.7301709 1.23746264,17.3349879 L5.27698177,14.2678769 Z" />
                                    </svg>
                                    <span className="text-gray-600 font-medium">{t('signInWithGoogle')}</span>
                                </button>
                            </div>

                            {/* Sign Up Link */}
                            <p className="text-center text-gray-600 pt-4">
                                {t('noAccount')}{' '}
                                <Link href="/register" className="font-bold text-blue-500 hover:text-blue-600 transition-colors">
                                    {t('signUp')}
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </main>

            {/* Footer */}
            <footer className="py-6 text-center text-gray-400 text-sm">
                {tCommon('footer')}
            </footer>
        </div>
    );
}