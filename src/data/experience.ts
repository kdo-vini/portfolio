export interface TimelineEntry {
    year: string;
    title: string;
    company: string;
    description: string;
    tags: string[];
}

export const experience: TimelineEntry[] = [
    {
        year: 'Mar 2025 – Feb 2026',
        title: 'Cloud Support Analyst',
        company: 'Hyland Software',
        description:
            'Own end-to-end enterprise support cases, performing deep troubleshooting, root cause analysis, and resolution or escalation. Work closely with Engineering and Product teams to troubleshoot defects and improve platform reliability. Ensure compliance with cloud security and change control policies.',
        tags: ['Cloud Support', 'Troubleshooting', 'Root Cause Analysis', 'Enterprise Software'],
    },
    {
        year: 'Late 2023 – Present',
        title: 'Founder & Full-Stack Developer',
        company: 'Téchne (techneia.com.br)',
        description:
            'Founded a tech company delivering AI-powered SaaS products and IT support services. I maintain Pilot (AI chatbot platform for WhatsApp/Instagram) and Zelo PDV (cloud POS system). Handle everything from product development to client relations and business strategy.',
        tags: ['JavaScript', 'Supabase', 'LLM', 'Stripe', 'SaaS', 'Entrepreneurship'],
    },
    {
        year: 'Aug 2024 – Dec 2024',
        title: 'Generative AI Analyst',
        company: 'Outlier AI (Freelance)',
        description:
            'Evaluated and classified AI responses based on accuracy and relevance. Provided structured feedback and communicated with teams to refine AI models and improve output quality.',
        tags: ['AI/ML', 'Prompt Engineering', 'Data Quality', 'Freelance'],
    },
    {
        year: 'Mar 2023 – Mar 2025',
        title: 'Support Analyst',
        company: 'Hapvida Notredame Intermédica',
        description:
            'Delivered remote and on-site IT support ensuring high employee satisfaction and productivity. Managed IT assets strategically, reducing downtime. Created reports and indicators that improved decision-making across departments. Developed and delivered IT training programs.',
        tags: ['IT Support', 'Helpdesk', 'Asset Management', 'Training', 'Reporting'],
    },
];

export interface Education {
    period: string;
    degree: string;
    institution: string;
    highlights: string[];
}

export const education: Education = {
    period: 'Jan 2022 – Dec 2024',
    degree: 'Systems Analysis and Development',
    institution: 'Faculdade de Tecnologia de Lins (FATEC)',
    highlights: [
        'Built RESTful APIs using Java with CRUD operations and data validation',
        'Developed full-stack web applications in JavaScript and PHP (MVC architecture)',
        'Designed and tested data workflows improving system consistency',
        'Authored two technical articles published through the institution',
    ],
};

export interface Certification {
    name: string;
    detail: string;
}

export const certifications: Certification[] = [
    { name: 'TOEIC', detail: '850pts — B2/C1 English Proficiency' },
    { name: 'ETF', detail: 'Technical Certification' },
];
