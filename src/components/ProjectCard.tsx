import { motion } from 'framer-motion';
import { FiExternalLink, FiGithub } from 'react-icons/fi';
import type { Project } from '../data/projects';
import { useI18n, type TranslationKey } from '../i18n';

interface Props {
    project: Project;
    index: number;
}

// Maps project IDs to their i18n key prefixes
const projectI18nMap: Record<string, string> = {
    'zelo-pdv': 'zelo',
    'midas-ai': 'midas',
    'techneia-website': 'techneia',
    'donutopia': 'donutopia',
    'opendoors': 'opendoors',
    'dcasacookies': 'dcasa',
};

export default function ProjectCard({ project, index }: Props) {
    const { t } = useI18n();
    const prefix = projectI18nMap[project.id];

    const tagline = prefix
        ? t(`${prefix}.tagline` as TranslationKey)
        : project.tagline;

    const description = prefix
        ? t(`${prefix}.description` as TranslationKey)
        : project.description;

    // Translate highlights dynamically
    const highlights = prefix
        ? project.highlights.map((_, i) => {
            const key = `${prefix}.h${i + 1}` as TranslationKey;
            return t(key);
        })
        : project.highlights;

    return (
        <motion.article
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group glass relative overflow-hidden rounded-2xl transition-all duration-500 hover:shadow-xl hover:shadow-black/8"
        >
            {/* Gradient Image Placeholder */}
            <div
                className="relative h-52 w-full overflow-hidden sm:h-56"
                style={{ background: project.gradient }}
            >
                {/* Overlay pattern */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{
                        backgroundImage:
                            'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)',
                        backgroundSize: '20px 20px',
                    }}
                />

                {/* Hover overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                    <div className="flex gap-3">
                        {project.liveUrl && (
                            <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                                aria-label={`View ${project.title} live`}
                            >
                                <FiExternalLink size={18} />
                            </a>
                        )}
                        {project.repoUrl && (
                            <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded-full bg-white/10 p-3 text-white backdrop-blur-sm transition-colors hover:bg-white/20"
                                aria-label={`View ${project.title} source`}
                            >
                                <FiGithub size={18} />
                            </a>
                        )}
                    </div>
                </div>

                {/* Category Badge */}
                <span className="absolute left-4 top-4 rounded-full bg-black/30 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-sm">
                    {project.category}
                </span>
            </div>

            {/* Content */}
            <div className="p-6">
                <h3 className="text-lg font-bold text-text-primary">{project.title}</h3>
                <p className="mt-1 text-sm text-text-secondary">{tagline}</p>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-text-muted">
                    {description}
                </p>

                {/* Tags */}
                <div className="mt-4 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-full bg-primary-600/10 px-2.5 py-0.5 text-xs font-medium text-primary-400"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Highlights */}
                {highlights.length > 0 && (
                    <ul className="mt-4 space-y-1.5">
                        {highlights.slice(0, 3).map((h, i) => (
                            <li
                                key={i}
                                className="flex items-start gap-2 text-xs text-text-muted"
                            >
                                <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-accent-400" />
                                {h}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </motion.article>
    );
}
