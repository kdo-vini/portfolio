export interface Project {
    id: string;
    title: string;
    tagline: string;
    description: string;
    tags: string[];
    category: 'saas' | 'web' | 'automation';
    gradient: string;
    liveUrl?: string;
    repoUrl?: string;
    highlights: string[];
}

export const projects: Project[] = [
    {
        id: 'zelo-pdv',
        title: 'Zelo PDV',
        tagline: 'Cloud Point of Sale System for Small Businesses',
        description:
            'A complete cloud-based POS SaaS built for small businesses — lanchonetes, restaurants, and retail. Features intuitive order management, real-time stock control, credit tracking (fiado), non-fiscal receipt printing, and comprehensive financial reporting. R$59.90/month with 30-day free trial.',
        tags: ['SvelteKit', 'Supabase', 'Stripe', 'Node.js'],
        category: 'saas',
        gradient: 'linear-gradient(135deg, #7c3aed, #2563eb)',
        liveUrl: 'https://zelopdv.com.br',
        repoUrl: 'https://github.com/kdo-vini/zelopdv',
        highlights: [
            'Full inventory management with real-time stock tracking',
            'Credit system with customer balance tracking',
            'Non-fiscal receipt printing integration',
            'Financial reporting dashboard with discount analytics',
            'Subscription billing via Stripe',
            'Admin panel with role-based access control',
        ],
    },
    {
        id: 'midas-ai',
        title: 'Midas AI',
        tagline: 'AI-Powered Personal Finance MicroSaaS',
        description:
            'A personal finance micro-SaaS that leverages AI to help users manage their money smarter. Features a premium black & gold luxury UI, intelligent spending insights, and automated financial tracking — built as a lean, focused product under the Téchne umbrella.',
        tags: ['React', 'Tailwind CSS', 'AI', 'SaaS', 'Finance'],
        category: 'saas',
        gradient: 'linear-gradient(135deg, #FFD700, #b39700)',
        liveUrl: 'https://midas.techneia.com.br/',
        repoUrl: 'https://github.com/kdo-vini/midasai',

        highlights: [
            'AI-driven personal finance insights and tracking',
            'Premium black & gold luxury UI design',
            'Built as a lean micro-SaaS for fast deployment',
            'Smart spending analysis and recommendations',
        ],
    },
    {
        id: 'techneia-website',
        title: 'Techneia.com.br',
        tagline: 'Téchne Corporate Website & Brand Identity',
        description:
            'Designed and developed the corporate website for Téchne — my tech company. A modern, conversion-optimized landing page showcasing SaaS products, IT support services, and company mission with WhatsApp integration and Calendly booking.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'SEO', 'Responsive'],
        category: 'web',
        gradient: 'linear-gradient(135deg, #10b981, #06b6d4)',
        liveUrl: 'https://techneia.com.br/',
        highlights: [
            'Conversion-optimized layout with clear CTAs',
            'WhatsApp & Calendly integration for lead capture',
            'SEO-optimized with Schema.org markup',
            'Mobile-first responsive design',
        ],
    },
    {
        id: 'donutopia',
        title: 'Donutopia',
        tagline: 'Landing Page for Artisan Donut Shop',
        description:
            'A charming and functional landing page for Donutopia, an artisan donut shop in Promissão-SP. Product showcase with mouth-watering visuals, menu integration, and seamless connection to sales channels.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Responsive', 'SEO'],
        category: 'web',
        gradient: 'linear-gradient(135deg, #f472b6, #e879f9)',
        liveUrl: 'https://donutopia.com.br',
        highlights: [
            'Product showcase with appetizing visual design',
            'Local SEO optimization for Promissão-SP',
            'Sales channel integration',
            'Mobile-first responsive layout',
        ],
    },
    {
        id: 'opendoors',
        title: 'OpenDoors Agência',
        tagline: 'Premium Agency Website with Interactive Animations',
        description:
            'A premium institutional website for OpenDoors Agency, featuring an interactive door-opening animation triggered on scroll. The most technically complex website in the portfolio, showcasing expertise in advanced CSS/JS animations and creative storytelling.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'GSAP', 'Animations'],
        category: 'web',
        gradient: 'linear-gradient(135deg, #f59e0b, #ef4444)',
        liveUrl: 'https://www.opendoorsagencia.com.br/',
        highlights: [
            'Interactive door-opening scroll animation',
            'Advanced CSS/JS animation expertise',
            'Premium institutional design',
            'Creative storytelling through interaction',
        ],
    },
    {
        id: 'dcasacookies',
        title: 'DCasa Cookies',
        tagline: 'Elegant Landing Page for Cookie Brand',
        description:
            'An elegant and conversion-focused landing page for DCasa Cookies. Showcases the product line with a focus on visual appeal and seamless WhatsApp ordering integration for direct customer conversion.',
        tags: ['HTML5', 'CSS3', 'JavaScript', 'WhatsApp API', 'Responsive'],
        category: 'web',
        gradient: 'linear-gradient(135deg, #92400e, #d97706)',
        liveUrl: 'https://dcasacookies.com.br/',
        highlights: [
            'Product-focused visual design',
            'WhatsApp ordering integration',
            'High-conversion landing page layout',
            'Warm, appetizing brand aesthetic',
        ],
    },

];

export const categories = [
    { key: 'all', label: 'All Projects' },
    { key: 'saas', label: 'SaaS' },
    { key: 'web', label: 'Web' },

] as const;
