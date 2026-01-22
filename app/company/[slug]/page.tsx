'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import {
    ArrowLeft,
    Globe as GlobeIcon,
    MapPin,
    Users,
    Building2,
    ExternalLink,
    Briefcase,
    Clock,
    DollarSign
} from 'lucide-react';

type Locale = 'th' | 'en';

interface Job {
    id: string;
    title: string;
    titleTh?: string;
    location: string;
    locationTh?: string;
    salary: string;
    type: string;
    typeTh?: string;
    timeAgo: string;
    timeAgoTh?: string;
    description: string;
}

interface Company {
    id: string;
    name: string;
    slug: string;
    logo: string;
    website?: string;
    about?: string;
    industry?: string;
    sizeRange?: string;
    location?: string;
    jobs: Job[];
}

export default function CompanyDetailPage() {
    const params = useParams();
    const router = useRouter();
    const t = useTranslations('company');
    const tCommon = useTranslations('common');
    const tNav = useTranslations('nav');

    const [currentLocale, setCurrentLocale] = useState<Locale>('th');
    const [company, setCompany] = useState<Company | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const match = document.cookie.match(/locale=([^;]+)/);
        if (match) {
            setCurrentLocale(match[1] as Locale);
        }
    }, []);

    useEffect(() => {
        const fetchCompany = async () => {
            try {
                const response = await fetch(`/api/company/${params.slug}`);
                const data = await response.json();

                if (!response.ok) {
                    setError(data.error || t('notFound'));
                    setIsLoading(false);
                    return;
                }

                setCompany(data.company);
                setIsLoading(false);
            } catch (err) {
                console.error('Error fetching company:', err);
                setError(t('notFound'));
                setIsLoading(false);
            }
        };

        if (params.slug) {
            fetchCompany();
        }
    }, [params.slug, t]);

    const switchLanguage = () => {
        const newLocale: Locale = currentLocale === 'th' ? 'en' : 'th';
        document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
        setCurrentLocale(newLocale);
        window.location.reload();
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-blue-200 animate-pulse">
                        <Briefcase size={32} className="text-white" />
                    </div>
                    <p className="text-gray-600">{t('loading')}</p>
                </div>
            </div>
        );
    }

    if (error || !company) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="text-6xl mb-4">🏢</div>
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">{t('notFound')}</h1>
                    <Link href="/internships">
                        <button className="mt-4 px-6 py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all">
                            {t('backToJobs')}
                        </button>
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="w-full py-4 px-6 md:px-12 flex items-center justify-between bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-50">
                <Link href="/dashboard" className="flex items-center gap-2">
                    <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                        <Briefcase size={18} className="text-white" />
                    </div>
                    <span className="text-xl font-bold text-gray-800">{tCommon('appName')}</span>
                </Link>

                <nav className="hidden md:flex items-center gap-8">
                    <Link href="/dashboard" className="text-gray-600 hover:text-blue-500 transition-colors font-medium">{tNav('home')}</Link>
                    <Link href="/internships" className="text-blue-500 font-medium">{tNav('internships')}</Link>
                    <Link href="/about" className="text-gray-600 hover:text-blue-500 transition-colors font-medium">{tNav('about')}</Link>
                    <Link href="/contact" className="text-gray-600 hover:text-blue-500 transition-colors font-medium">{tNav('contact')}</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <button onClick={switchLanguage} className="flex items-center gap-2 px-3 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-all">
                        <GlobeIcon size={16} className="text-gray-600" />
                        <span className="text-sm font-medium text-gray-700">{currentLocale === 'th' ? 'TH' : 'EN'}</span>
                    </button>
                    <Link href="/login" className="text-gray-600 hover:text-blue-500 font-medium transition-colors">{tNav('signIn')}</Link>
                    <Link href="/register">
                        <button className="px-5 py-2 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-full hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-200">
                            {tNav('register')}
                        </button>
                    </Link>
                </div>
            </header>

            {/* Back Button */}
            <div className="px-6 md:px-12 lg:px-20 py-6">
                <Link href="/internships">
                    <button className="flex items-center gap-2 text-gray-600 hover:text-blue-500 transition-colors">
                        <ArrowLeft size={20} />
                        <span className="font-medium">{t('backToJobs')}</span>
                    </button>
                </Link>
            </div>

            {/* Company Header */}
            <section className="px-6 md:px-12 lg:px-20 pb-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
                    <div className="flex flex-col md:flex-row gap-6 items-start">
                        {/* Company Logo */}
                        <div className="w-24 h-24 bg-gray-100 rounded-2xl flex items-center justify-center text-4xl flex-shrink-0">
                            {company.logo}
                        </div>

                        {/* Company Info */}
                        <div className="flex-1">
                            <h1 className="text-3xl font-bold text-gray-900 mb-3">{company.name}</h1>

                            <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
                                {company.industry && (
                                    <span className="flex items-center gap-2">
                                        <Building2 size={18} />
                                        {company.industry}
                                    </span>
                                )}
                                {company.location && (
                                    <span className="flex items-center gap-2">
                                        <MapPin size={18} />
                                        {company.location}
                                    </span>
                                )}
                                {company.sizeRange && (
                                    <span className="flex items-center gap-2">
                                        <Users size={18} />
                                        {company.sizeRange} {t('employees')}
                                    </span>
                                )}
                            </div>

                            {company.website && (
                                <a
                                    href={company.website}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100 transition-all font-medium"
                                >
                                    <ExternalLink size={18} />
                                    {t('visitWebsite')}
                                </a>
                            )}
                        </div>
                    </div>

                    {/* About Section */}
                    {company.about && (
                        <div className="mt-6 pt-6 border-t border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900 mb-3">{t('about')}</h2>
                            <p className="text-gray-600 leading-relaxed">{company.about}</p>
                        </div>
                    )}
                </div>
            </section>

            {/* Job Listings */}
            <section className="px-6 md:px-12 lg:px-20 pb-16">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {t('openPositions')} ({company.jobs.length})
                </h2>

                {company.jobs.length === 0 ? (
                    <div className="bg-white rounded-2xl p-12 text-center border border-gray-200">
                        <p className="text-gray-500">{currentLocale === 'th' ? 'ไม่มีตำแหน่งงานที่เปิดรับในขณะนี้' : 'No open positions at the moment'}</p>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {company.jobs.map((job) => (
                            <div key={job.id} className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all">
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <h3 className="font-semibold text-gray-900 text-lg mb-1">
                                            {currentLocale === 'th' && job.titleTh ? job.titleTh : job.title}
                                        </h3>
                                        <p className="text-sm text-gray-600">{company.name}</p>
                                    </div>
                                </div>

                                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-3">
                                    <span className="flex items-center gap-1">
                                        <MapPin size={14} />
                                        {currentLocale === 'th' && job.locationTh ? job.locationTh : job.location}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={14} />
                                        {currentLocale === 'th' && job.typeTh ? job.typeTh : job.type}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <DollarSign size={14} />
                                        {job.salary}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock size={14} />
                                        {currentLocale === 'th' && job.timeAgoTh ? job.timeAgoTh : job.timeAgo}
                                    </span>
                                </div>

                                <p className="text-sm text-gray-600 leading-relaxed mb-4">{job.description}</p>

                                <button className="px-6 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-all font-medium">
                                    {currentLocale === 'th' ? 'สมัครงาน' : 'Apply Now'}
                                </button>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
