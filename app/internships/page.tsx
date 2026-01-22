'use client';

import { useState, useEffect } from 'react';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import {
  Search,
  MapPin,
  Building2,
  Clock,
  Users,
  Briefcase,
  Globe,
  Filter,
  Mail,
  Bell,
  ChevronDown,
  Star,
  DollarSign
} from 'lucide-react';

type Locale = 'th' | 'en';

const allInternships = [
  {
    id: 1,
    company: 'Linear company',
    logo: '🔷',
    position: 'Software Engineer',
    positionTh: 'Software Engineer',
    location: 'Brussels',
    locationTh: 'บรัสเซลส์',
    salary: '50-55k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '29 min ago',
    timeAgoTh: '29 นาทีที่แล้ว',
    isNew: true,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 2,
    company: 'Notion',
    logo: '📝',
    position: 'Junior UI Designer',
    positionTh: 'Junior UI Designer',
    location: 'Madrid',
    locationTh: 'มาดริด',
    salary: '30-35k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '1 day ago',
    timeAgoTh: '1 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 3,
    company: 'Spline studio',
    logo: '🎨',
    position: 'Technical Support Engineer',
    positionTh: 'Technical Support Engineer',
    location: 'United States',
    locationTh: 'สหรัฐอเมริกา',
    salary: '50-60k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '1 day ago',
    timeAgoTh: '1 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 4,
    company: 'Raycast corp',
    logo: '⚡',
    position: 'Product Designer',
    positionTh: 'Product Designer',
    location: 'London',
    locationTh: 'ลอนดอน',
    salary: '40-42k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '2 days ago',
    timeAgoTh: '2 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 5,
    company: 'Loom',
    logo: '🎥',
    position: 'Copywriter (Growth)',
    positionTh: 'Copywriter (Growth)',
    location: 'London',
    locationTh: 'ลอนดอน',
    salary: '38-40k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '3 days ago',
    timeAgoTh: '3 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 6,
    company: 'Trainline group',
    logo: '🚄',
    position: 'Senior UX/UI Designer',
    positionTh: 'Senior UX/UI Designer',
    location: 'Paris',
    locationTh: 'ปารีส',
    salary: '38-42k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '4 days ago',
    timeAgoTh: '4 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 7,
    company: 'Microsoft',
    logo: '🪟',
    position: 'Software Development Intern',
    positionTh: 'นักศึกษาฝึกงาน Software Development',
    location: 'Seattle',
    locationTh: 'ซีแอตเทิล',
    salary: '45-50k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '5 days ago',
    timeAgoTh: '5 วันที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  },
  {
    id: 8,
    company: 'Figma',
    logo: '🎨',
    position: 'Design Intern',
    positionTh: 'นักศึกษาฝึกงาน Design',
    location: 'San Francisco',
    locationTh: 'ซานฟรานซิสโก',
    salary: '42-48k',
    type: 'Full time',
    typeTh: 'เต็มเวลา',
    timeAgo: '1 week ago',
    timeAgoTh: '1 สัปดาห์ที่แล้ว',
    isNew: false,
    description: 'Mollit in laborum tempor Lorem incididunt irure. Aute eu ex ad sunt. Pariatur sint culpa do incididunt eiusmod eiusmod culpa. laborum tempor Lorem incididunt.'
  }
];

const filterOptions = [
  { label: 'Near me', labelTh: 'ใกล้ฉัน', value: 'near' },
  { label: 'Remote job', labelTh: 'ทำงานระยะไกล', value: 'remote' },
  { label: 'Exact location', labelTh: 'สถานที่แน่นอน', value: 'exact' },
  { label: 'Within 15 km', labelTh: 'ภายใน 15 กม.', value: 'within15' }
];

const salaryRanges = [
  { label: 'Hourly', labelTh: 'รายชั่วโมง', value: 'hourly' },
  { label: 'Monthly', labelTh: 'รายเดือน', value: 'monthly' },
  { label: 'Yearly', labelTh: 'รายปี', value: 'yearly' }
];

const experienceLevels = [
  { label: 'Any experience', labelTh: 'ประสบการณ์ใดๆ', value: 'any' },
  { label: 'Internship', labelTh: 'ฝึกงาน', value: 'internship' },
  { label: 'Entry level', labelTh: 'ระดับเริ่มต้น', value: 'entry' },
  { label: 'Work remotely', labelTh: 'ทำงานระยะไกล', value: 'remote' }
];

const employmentTypes = [
  { label: 'Full-time', labelTh: 'เต็มเวลา', value: 'fulltime' },
  { label: 'Temporary', labelTh: 'ชั่วคราว', value: 'temporary' },
  { label: 'Part-time', labelTh: 'พาร์ทไทม์', value: 'parttime' }
];

export default function InternshipsPage() {
  const t = useTranslations('home');
  const tCommon = useTranslations('common');
  const tNav = useTranslations('nav');

  const [currentLocale, setCurrentLocale] = useState<Locale>('th');
  const [searchQuery, setSearchQuery] = useState('');
  const [locationQuery, setLocationQuery] = useState('');
  const [selectedLocationFilter, setSelectedLocationFilter] = useState('remote');
  const [emailNotification, setEmailNotification] = useState('');
  const [selectedSalary, setSelectedSalary] = useState<string[]>([]);
  const [selectedExperience, setSelectedExperience] = useState<string[]>([]);
  const [selectedEmployment, setSelectedEmployment] = useState<string[]>(['fulltime']);

  useEffect(() => {
    const match = document.cookie.match(/locale=([^;]+)/);
    if (match) {
      setCurrentLocale(match[1] as Locale);
    }
  }, []);

  const switchLanguage = () => {
    const newLocale: Locale = currentLocale === 'th' ? 'en' : 'th';
    document.cookie = `locale=${newLocale};path=/;max-age=31536000`;
    setCurrentLocale(newLocale);
    window.location.reload();
  };

  const handleCheckboxChange = (value: string, selectedArray: string[], setSelectedArray: (arr: string[]) => void) => {
    if (selectedArray.includes(value)) {
      setSelectedArray(selectedArray.filter(item => item !== value));
    } else {
      setSelectedArray([...selectedArray, value]);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - ใช้ของเราเอง */}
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
            <Globe size={16} className="text-gray-600" />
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

      {/* Hero Section */}
      <section className="px-6 md:px-12 lg:px-20 py-16">
        <div className="max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
            Find your <span className="text-blue-500">new job</span> today
          </h1>
          <p className="text-gray-600 text-lg mb-12 max-w-2xl">
            {currentLocale === 'th'
              ? 'หางานฝึกงานหลายพันตำแหน่งในสาขาคอมพิวเตอร์ วิศวกรรม และเทคโนโลยีกำลังรอคุณอยู่'
              : 'Thousands of jobs in the computer, engineering and technology sectors are waiting for you.'}
          </p>

          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={currentLocale === 'th' ? 'ตำแหน่งงานที่คุณกำลังมองหา?' : 'What position are you looking for?'}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <div className="flex-1 relative">
              <MapPin size={20} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder={currentLocale === 'th' ? 'สถานที่' : 'Location'}
                value={locationQuery}
                onChange={(e) => setLocationQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="px-8 py-4 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-all whitespace-nowrap">
              {currentLocale === 'th' ? 'ค้นหางาน' : 'Search job'}
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="px-6 md:px-12 lg:px-20 pb-16">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4">
                {currentLocale === 'th' ? 'ตัวกรอง' : 'Filters'}
              </h3>

              {/* Location Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  {currentLocale === 'th' ? 'สถานที่' : 'Location'}
                </h4>
                <div className="space-y-2">
                  {filterOptions.map((option) => (
                    <label key={option.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="location"
                        value={option.value}
                        checked={selectedLocationFilter === option.value}
                        onChange={(e) => setSelectedLocationFilter(e.target.value)}
                        className="w-4 h-4 text-blue-500 border-gray-300 focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {currentLocale === 'th' ? option.labelTh : option.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Salary Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  {currentLocale === 'th' ? 'เงินเดือน' : 'Salary'}
                </h4>
                <div className="space-y-2">
                  {salaryRanges.map((range) => (
                    <label key={range.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedSalary.includes(range.value)}
                        onChange={() => handleCheckboxChange(range.value, selectedSalary, setSelectedSalary)}
                        className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {currentLocale === 'th' ? range.labelTh : range.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Work Experience Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  {currentLocale === 'th' ? 'ประสบการณ์ทำงาน' : 'Work experience'}
                </h4>
                <div className="space-y-2">
                  {experienceLevels.map((level) => (
                    <label key={level.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedExperience.includes(level.value)}
                        onChange={() => handleCheckboxChange(level.value, selectedExperience, setSelectedExperience)}
                        className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {currentLocale === 'th' ? level.labelTh : level.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Type of employment Filter */}
              <div className="mb-6">
                <h4 className="font-medium text-gray-900 mb-3">
                  {currentLocale === 'th' ? 'ประเภทการจ้างงาน' : 'Type of employment'}
                </h4>
                <div className="space-y-2">
                  {employmentTypes.map((type) => (
                    <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedEmployment.includes(type.value)}
                        onChange={() => handleCheckboxChange(type.value, selectedEmployment, setSelectedEmployment)}
                        className="w-4 h-4 text-blue-500 border-gray-300 rounded focus:ring-blue-500"
                      />
                      <span className="text-sm text-gray-700">
                        {currentLocale === 'th' ? type.labelTh : type.label}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Email Notification Card */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 mt-6">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={20} className="text-blue-500" />
                <h4 className="font-medium text-gray-900">
                  {currentLocale === 'th' ? 'แจ้งเตือนงานทางอีเมล' : 'Email me for jobs'}
                </h4>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {currentLocale === 'th'
                  ? 'รับการแจ้งเตือนงานใหม่ทางอีเมล'
                  : 'Ut esse aliquam aute. Sit enim labore dolore. Aute ea fugiat commodo ea fois.'}
              </p>
              <input
                type="email"
                placeholder="name@email.com"
                value={emailNotification}
                onChange={(e) => setEmailNotification(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent mb-3"
              />
              <button className="w-full py-2 bg-blue-500 text-white font-medium rounded-lg hover:bg-blue-600 transition-all text-sm">
                {currentLocale === 'th' ? 'สมัครรับข่าวสาร' : 'Subscribe'}
              </button>
            </div>

            {/* Get noticed faster Card */}
            <div className="bg-white rounded-lg p-6 border border-gray-200 mt-6">
              <div className="flex items-center gap-2 mb-3">
                <Bell size={20} className="text-orange-500" />
                <h4 className="font-medium text-gray-900">
                  {currentLocale === 'th' ? 'ให้นายจ้างสังเกตเห็นคุณเร็วขึ้น' : 'Get noticed faster'}
                </h4>
              </div>
              <p className="text-sm text-gray-600 mb-4">
                {currentLocale === 'th'
                  ? 'อัปโหลดเรซูเม่ของคุณเพื่อให้นายจ้างสามารถค้นหาคุณได้'
                  : 'Quis adipiscing eleifend risus adipiscing magna suscipit quis lorem ipsum dolor sit amet consectetur.'}
              </p>
              <button className="w-full py-2 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-all text-sm">
                {currentLocale === 'th' ? 'อัปโหลดเรซูเม่' : 'Upload your resume'}
              </button>
            </div>
          </div>

          {/* Jobs List */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {allInternships.length} {currentLocale === 'th' ? 'งาน' : 'Jobs'}
              </h2>
              <div className="flex items-center gap-2">
                <Filter size={16} className="text-gray-400" />
                <select className="text-sm text-gray-600 border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>{currentLocale === 'th' ? 'กรองตาม' : 'Filter by'}</option>
                  <option>{currentLocale === 'th' ? 'ล่าสุด' : 'Most recent'}</option>
                  <option>{currentLocale === 'th' ? 'เงินเดือนสูงไปต่ำ' : 'Salary high to low'}</option>
                  <option>{currentLocale === 'th' ? 'เงินเดือนต่ำไปสูง' : 'Salary low to high'}</option>
                </select>
              </div>
            </div>

            <div className="space-y-4">
              {allInternships.map((job) => {
                const companySlug = job.company.toLowerCase().replace(/\s+/g, '-');
                return (
                  <div
                    key={job.id}
                    onClick={() => window.location.href = `/company/${companySlug}`}
                    className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-md transition-all cursor-pointer"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                        {job.logo}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="text-sm text-gray-600 mb-1">{job.company}</p>
                            <h3 className="font-semibold text-gray-900 mb-1 flex items-center gap-2">
                              {currentLocale === 'th' ? job.positionTh : job.position}
                              {job.isNew && (
                                <span className="px-2 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded">
                                  New post
                                </span>
                              )}
                            </h3>
                          </div>
                        </div>

                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                          <span className="flex items-center gap-1">
                            <MapPin size={14} />
                            {currentLocale === 'th' ? job.locationTh : job.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {currentLocale === 'th' ? job.typeTh : job.type}
                          </span>
                          <span className="flex items-center gap-1">
                            <DollarSign size={14} />
                            {job.salary}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock size={14} />
                            {currentLocale === 'th' ? job.timeAgoTh : job.timeAgo}
                          </span>
                        </div>

                        <p className="text-sm text-gray-600 leading-relaxed">
                          {job.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Pagination */}
            <div className="flex items-center justify-center gap-2 mt-8">
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
                ‹
              </button>
              <button className="w-8 h-8 flex items-center justify-center bg-blue-500 text-white rounded">
                1
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900">
                2
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900">
                3
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900">
                4
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900">
                5
              </button>
              <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600">
                ›
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}