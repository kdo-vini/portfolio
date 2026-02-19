import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import ProjectCard from './ProjectCard';
import { projects, categories } from '../data/projects';
import { useI18n } from '../i18n';

export default function ProjectsGallery() {
    const [active, setActive] = useState('all');
    const { t } = useI18n();

    const filtered =
        active === 'all'
            ? projects
            : projects.filter((p) => p.category === active);

    const catLabels: Record<string, string> = {
        all: t('projects.all'),
        saas: 'SaaS',
        web: 'Web',
    };

    return (
        <section id="projects" className="relative py-24 sm:py-32">
            {/* Background accent */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base-900 via-base-800/60 to-base-900" />

            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading
                    title={t('projects.title')}
                    subtitle={t('projects.subtitle')}
                />

                {/* Filter Tabs */}
                <div className="mb-12 flex flex-wrap justify-center gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat.key}
                            onClick={() => setActive(cat.key)}
                            className={`relative rounded-full px-5 py-2 text-sm font-medium transition-all duration-300 ${active === cat.key
                                ? 'text-white'
                                : 'text-text-muted hover:text-text-secondary'
                                }`}
                        >
                            {active === cat.key && (
                                <motion.div
                                    layoutId="activeTab"
                                    className="absolute inset-0 rounded-full bg-accent-400"
                                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{catLabels[cat.key] ?? cat.label}</span>
                        </button>
                    ))}
                </div>

                {/* Grid */}
                <motion.div
                    layout
                    className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2"
                >
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <ProjectCard key={project.id} project={project} index={i} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
