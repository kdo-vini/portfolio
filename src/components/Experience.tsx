import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { education, certifications } from '../data/experience';
import { FiBookOpen, FiAward } from 'react-icons/fi';
import { useI18n, type TranslationKey } from '../i18n';

const expEntries = [
    { yearKey: null, year: 'Mar 2025 – Feb 2026', titleKey: 'exp.hyland.title' as const, company: 'Hyland Software', descKey: 'exp.hyland.desc' as const, tags: ['Cloud Support', 'Troubleshooting', 'Root Cause Analysis', 'Enterprise Software'] },
    { yearKey: null, year: 'Late 2023 – Present', titleKey: 'exp.techne.title' as const, company: 'Téchne (techneia.com.br)', descKey: 'exp.techne.desc' as const, tags: ['JavaScript', 'Supabase', 'LLM', 'Stripe', 'SaaS', 'Entrepreneurship'] },
    { yearKey: null, year: 'Aug 2024 – Dec 2024', titleKey: 'exp.outlier.title' as const, company: 'Outlier AI (Freelance)', descKey: 'exp.outlier.desc' as const, tags: ['AI/ML', 'Prompt Engineering', 'Data Quality', 'Freelance'] },
    { yearKey: null, year: 'Mar 2023 – Mar 2025', titleKey: 'exp.hapvida.title' as const, company: 'Hapvida Notredame Intermédica', descKey: 'exp.hapvida.desc' as const, tags: ['IT Support', 'Helpdesk', 'Asset Management', 'Training', 'Reporting'] },
];

const eduHighlightKeys: TranslationKey[] = ['edu.h1', 'edu.h2', 'edu.h3', 'edu.h4'];

export default function Experience() {
    const { t } = useI18n();

    return (
        <section id="experience" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading
                    title={t('exp.title')}
                    subtitle={t('exp.subtitle')}
                />

                <div className="relative mx-auto max-w-3xl">
                    {/* Timeline line */}
                    <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-primary-500/50 via-primary-500/20 to-transparent sm:left-1/2 sm:-translate-x-px" />

                    {expEntries.map((entry, i) => {
                        const isLeft = i % 2 === 0;
                        return (
                            <motion.div
                                key={entry.titleKey}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: '-80px' }}
                                transition={{ duration: 0.5, delay: i * 0.12 }}
                                className={`relative mb-12 pl-12 sm:w-1/2 sm:pl-0 ${isLeft ? 'sm:pr-12 sm:text-right' : 'sm:ml-auto sm:pl-12'
                                    }`}
                            >
                                {/* Dot */}
                                <div
                                    className={`absolute top-2 h-3 w-3 rounded-full border-2 border-primary-500 bg-base-900 ${isLeft
                                        ? 'left-[10px] sm:-right-[7px] sm:left-auto'
                                        : 'left-[10px] sm:-left-[7px]'
                                        }`}
                                />

                                {/* Year */}
                                <span className="mb-1 inline-block font-mono text-xs font-semibold text-accent-500">
                                    {entry.year}
                                </span>

                                {/* Card */}
                                <div className="glass rounded-xl p-5">
                                    <h3 className="text-base font-bold text-text-primary">
                                        {t(entry.titleKey)}
                                    </h3>
                                    <p className="text-sm font-medium text-primary-600">
                                        {entry.company}
                                    </p>
                                    <p className="mt-2 text-sm leading-relaxed text-text-muted">
                                        {t(entry.descKey)}
                                    </p>
                                    <div
                                        className={`mt-3 flex flex-wrap gap-1.5 ${isLeft ? 'sm:justify-end' : ''
                                            }`}
                                    >
                                        {entry.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="rounded-full bg-primary-600/10 px-2 py-0.5 text-[10px] font-medium text-primary-600"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Education & Certifications */}
                <div className="mx-auto mt-16 grid max-w-3xl gap-6 sm:grid-cols-2">
                    {/* Education */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className="glass rounded-2xl p-6"
                    >
                        <div className="mb-4 flex items-center gap-2 text-primary-600">
                            <FiBookOpen size={20} />
                            <h3 className="text-lg font-bold text-text-primary">{t('exp.education')}</h3>
                        </div>
                        <span className="font-mono text-xs text-accent-500">{education.period}</span>
                        <p className="mt-1 text-sm font-semibold text-text-primary">{t('edu.degree')}</p>
                        <p className="text-sm text-text-muted">{education.institution}</p>
                        <ul className="mt-3 space-y-1.5">
                            {eduHighlightKeys.map((key, i) => (
                                <li key={i} className="flex items-start gap-2 text-xs text-text-muted">
                                    <span className="mt-1 h-1 w-1 shrink-0 rounded-full bg-primary-500" />
                                    {t(key)}
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Certifications */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="glass rounded-2xl p-6"
                    >
                        <div className="mb-4 flex items-center gap-2 text-primary-600">
                            <FiAward size={20} />
                            <h3 className="text-lg font-bold text-text-primary">{t('exp.certifications')}</h3>
                        </div>
                        <div className="space-y-4">
                            {certifications.map((cert) => (
                                <div key={cert.name}>
                                    <p className="text-sm font-semibold text-text-primary">{cert.name}</p>
                                    <p className="text-xs text-text-muted">
                                        {cert.name === 'TOEIC' ? t('cert.toeic') : t('cert.etf')}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 rounded-xl bg-base-700/50 p-4">
                            <p className="text-xs font-medium text-text-secondary">{t('exp.languages')}</p>
                            <div className="mt-2 flex gap-2">
                                <span className="flex items-center gap-1.5 rounded-full bg-primary-600/10 px-3 py-1 text-xs font-medium text-primary-600">
                                    <svg width="16" height="11" viewBox="0 0 20 14" className="rounded-[1px]"><rect width="20" height="14" fill="#009739" /><polygon points="10,1 19,7 10,13 1,7" fill="#FEDD00" /><circle cx="10" cy="7" r="3" fill="#012169" /></svg>
                                    {t('exp.portuguese')}
                                </span>
                                <span className="flex items-center gap-1.5 rounded-full bg-accent-500/10 px-3 py-1 text-xs font-medium text-accent-500">
                                    <svg width="16" height="11" viewBox="0 0 20 14" className="rounded-[1px]"><rect width="20" height="14" fill="#B22234" /><rect y="2" width="20" height="2" fill="#fff" /><rect y="6" width="20" height="2" fill="#fff" /><rect y="10" width="20" height="2" fill="#fff" /><rect width="8" height="8" fill="#3C3B6E" /></svg>
                                    {t('exp.english')}
                                </span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
