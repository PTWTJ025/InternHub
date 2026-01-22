import { NextRequest, NextResponse } from 'next/server';

// Mock data for companies (fallback when database is not available)
const mockCompanies: Record<string, any> = {
    'linear-company': {
        id: '1',
        name: 'Linear company',
        slug: 'linear-company',
        logo: '🔷',
        website: 'https://linear.app',
        about: 'Linear is a modern software project management tool designed for high-performance teams. We build tools that help teams plan and build great products.',
        industry: 'Technology',
        sizeRange: '50-200',
        location: 'Brussels, Belgium',
        jobs: [
            {
                id: '1',
                title: 'Software Engineer',
                titleTh: 'Software Engineer',
                location: 'Brussels',
                locationTh: 'บรัสเซลส์',
                salary: '50-55k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '29 min ago',
                timeAgoTh: '29 นาทีที่แล้ว',
                description: 'We are looking for a talented Software Engineer to join our team. You will work on building scalable applications and contribute to our core product development.',
            },
        ],
    },
    'notion': {
        id: '2',
        name: 'Notion',
        slug: 'notion',
        logo: '📝',
        website: 'https://notion.so',
        about: 'Notion is an all-in-one workspace for notes, tasks, wikis, and databases. We are building the future of productivity tools.',
        industry: 'Technology',
        sizeRange: '200-500',
        location: 'San Francisco, USA',
        jobs: [
            {
                id: '2',
                title: 'Junior UI Designer',
                titleTh: 'Junior UI Designer',
                location: 'Madrid',
                locationTh: 'มาดริด',
                salary: '30-35k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '1 day ago',
                timeAgoTh: '1 วันที่แล้ว',
                description: 'Join our design team to create beautiful and intuitive user interfaces. You will collaborate with product managers and engineers to deliver exceptional user experiences.',
            },
        ],
    },
    'spline-studio': {
        id: '3',
        name: 'Spline studio',
        slug: 'spline-studio',
        logo: '🎨',
        website: 'https://spline.design',
        about: 'Spline is a 3D design tool for the web. We empower designers to create interactive 3D experiences directly in the browser.',
        industry: 'Design & Technology',
        sizeRange: '10-50',
        location: 'Remote',
        jobs: [
            {
                id: '3',
                title: 'Technical Support Engineer',
                titleTh: 'Technical Support Engineer',
                location: 'United States',
                locationTh: 'สหรัฐอเมริกา',
                salary: '50-60k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '1 day ago',
                timeAgoTh: '1 วันที่แล้ว',
                description: 'Provide technical support to our users and help them get the most out of Spline. You will troubleshoot issues and work closely with the engineering team.',
            },
        ],
    },
    'raycast-corp': {
        id: '4',
        name: 'Raycast corp',
        slug: 'raycast-corp',
        logo: '⚡',
        website: 'https://raycast.com',
        about: 'Raycast is a blazingly fast, totally extendable launcher. It lets you complete tasks, calculate, share common links, and much more.',
        industry: 'Technology',
        sizeRange: '20-100',
        location: 'London, UK',
        jobs: [
            {
                id: '4',
                title: 'Product Designer',
                titleTh: 'Product Designer',
                location: 'London',
                locationTh: 'ลอนดอน',
                salary: '40-42k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '2 days ago',
                timeAgoTh: '2 วันที่แล้ว',
                description: 'Design beautiful and functional user interfaces for our productivity tool. You will work on the entire product lifecycle from concept to launch.',
            },
        ],
    },
    'loom': {
        id: '5',
        name: 'Loom',
        slug: 'loom',
        logo: '🎥',
        website: 'https://loom.com',
        about: 'Loom is a video messaging tool that helps you get your message across through instantly shareable videos.',
        industry: 'Technology',
        sizeRange: '100-500',
        location: 'San Francisco, USA',
        jobs: [
            {
                id: '5',
                title: 'Copywriter (Growth)',
                titleTh: 'Copywriter (Growth)',
                location: 'London',
                locationTh: 'ลอนดอน',
                salary: '38-40k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '3 days ago',
                timeAgoTh: '3 วันที่แล้ว',
                description: 'Create compelling copy for our growth campaigns. You will work with the marketing team to drive user acquisition and engagement.',
            },
        ],
    },
    'trainline-group': {
        id: '6',
        name: 'Trainline group',
        slug: 'trainline-group',
        logo: '🚄',
        website: 'https://trainline.com',
        about: 'Trainline is a leading train and coach tickets retailer. We make rail and coach travel easier and more accessible.',
        industry: 'Transportation',
        sizeRange: '500-1000',
        location: 'Paris, France',
        jobs: [
            {
                id: '6',
                title: 'Senior UX/UI Designer',
                titleTh: 'Senior UX/UI Designer',
                location: 'Paris',
                locationTh: 'ปารีส',
                salary: '38-42k',
                type: 'Full time',
                typeTh: 'เต็มเวลา',
                timeAgo: '4 days ago',
                timeAgoTh: '4 วันที่แล้ว',
                description: 'Lead the design of our mobile and web applications. You will work with cross-functional teams to create delightful user experiences.',
            },
        ],
    },
    'microsoft': {
        id: '7',
        name: 'Microsoft',
        slug: 'microsoft',
        logo: '🪟',
        website: 'https://microsoft.com',
        about: 'Microsoft is a global technology company that develops, manufactures, licenses, supports, and sells computer software, consumer electronics, and personal computers.',
        industry: 'Technology',
        sizeRange: '10000+',
        location: 'Seattle, USA',
        jobs: [
            {
                id: '7',
                title: 'Software Development Intern',
                titleTh: 'นักศึกษาฝึกงาน Software Development',
                location: 'Seattle',
                locationTh: 'ซีแอตเทิล',
                salary: '45-50k',
                type: 'Internship',
                typeTh: 'ฝึกงาน',
                timeAgo: '5 days ago',
                timeAgoTh: '5 วันที่แล้ว',
                description: 'Join our team as a software development intern. You will work on real projects and learn from experienced engineers.',
            },
        ],
    },
    'figma': {
        id: '8',
        name: 'Figma',
        slug: 'figma',
        logo: '🎨',
        website: 'https://figma.com',
        about: 'Figma is a collaborative interface design tool. We help teams create, test, and ship better designs from start to finish.',
        industry: 'Design & Technology',
        sizeRange: '500-1000',
        location: 'San Francisco, USA',
        jobs: [
            {
                id: '8',
                title: 'Design Intern',
                titleTh: 'นักศึกษาฝึกงาน Design',
                location: 'San Francisco',
                locationTh: 'ซานฟรานซิสโก',
                salary: '42-48k',
                type: 'Internship',
                typeTh: 'ฝึกงาน',
                timeAgo: '1 week ago',
                timeAgoTh: '1 สัปดาห์ที่แล้ว',
                description: 'Work alongside our design team to create beautiful and functional interfaces. You will contribute to our design system and product features.',
            },
        ],
    },
};

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        // Await params in Next.js 15+
        const { slug } = await params;

        if (!slug) {
            return NextResponse.json(
                { error: 'Company slug is required' },
                { status: 400 }
            );
        }

        // Return mock data
        if (mockCompanies[slug]) {
            return NextResponse.json({
                success: true,
                company: mockCompanies[slug],
            });
        }

        // Company not found
        return NextResponse.json(
            { error: 'Company not found' },
            { status: 404 }
        );
    } catch (error) {
        console.error('Error fetching company:', error);
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        );
    }
}
