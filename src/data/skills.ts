export interface SkillCategory {
    name: string;
    icon: string;
    skills: Skill[];
}

export interface Skill {
    name: string;
    level: number; // 0-100
}

export const skillCategories: SkillCategory[] = [
    {
        name: 'Languages & Core',
        icon: '⚡',
        skills: [
            { name: 'JavaScript', level: 80 },
            { name: 'TypeScript', level: 78 },
            { name: 'HTML5 & CSS3', level: 95 },
            { name: 'SQL', level: 92 },
            { name: 'PHP', level: 55 },
        ],
    },
    {
        name: 'Frameworks & Libraries',
        icon: '🧩',
        skills: [
            { name: 'SvelteKit', level: 82 },
            { name: 'React', level: 80 },
            { name: 'Node.js', level: 72 },
            { name: 'Tailwind CSS', level: 85 },
            { name: 'REST APIs', level: 80 },
        ],
    },
    {
        name: 'Cloud & Infrastructure',
        icon: '☁️',
        skills: [
            { name: 'Supabase', level: 82 },
            { name: 'Vercel', level: 80 },
            { name: 'IIS / Windows Server', level: 75 },
            { name: 'Linux Fundamentals', level: 65 },
        ],
    },
    {
        name: 'Tools & Troubleshooting',
        icon: '🛠️',
        skills: [
            { name: 'Splunk / Event Viewer / Procmon', level: 85 },
            { name: 'Git & GitHub', level: 88 },
            { name: 'Postman', level: 85 },
            { name: 'Technical Documentation', level: 85 },
        ],
    },
    {
        name: 'AI & Automation',
        icon: '🤖',
        skills: [
            { name: 'LLM Integration', level: 85 },
            { name: 'Prompt Engineering', level: 90 },
            { name: 'AI Workflow Automation', level: 78 },
            { name: 'Web Scraping', level: 72 },
        ],
    },
];
