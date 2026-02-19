import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { skillCategories } from '../data/skills';
import { useI18n, type TranslationKey } from '../i18n';

const catI18nMap: Record<string, TranslationKey> = {
    'Languages & Core': 'skill.cat.lang',
    'Frameworks & Libraries': 'skill.cat.frameworks',
    'Cloud & Infrastructure': 'skill.cat.cloud',
    'Tools & Troubleshooting': 'skill.cat.tools',
    'AI & Automation': 'skill.cat.ai',
};

export default function Skills() {
    const { t } = useI18n();

    return (
        <section id="skills" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading
                    title={t('skills.title')}
                    subtitle={t('skills.subtitle')}
                />

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {skillCategories.map((cat, catIdx) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                            className="glass rounded-2xl p-6"
                        >
                            <div className="mb-5 flex items-center gap-3">
                                <span className="text-2xl">{cat.icon}</span>
                                <h3 className="text-base font-bold text-text-primary">
                                    {catI18nMap[cat.name] ? t(catI18nMap[cat.name]) : cat.name}
                                </h3>
                            </div>
                            <div className="space-y-4">
                                {cat.skills.map((skill, skillIdx) => (
                                    <div key={skill.name}>
                                        <div className="mb-1 flex items-center justify-between">
                                            <span className="text-sm text-text-secondary">
                                                {skill.name}
                                            </span>
                                            <span className="font-mono text-xs text-text-muted">
                                                {skill.level}%
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-base-700">
                                            <motion.div
                                                className="h-full rounded-full bg-gradient-to-r from-primary-500 to-accent-400"
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${skill.level}%` }}
                                                viewport={{ once: true }}
                                                transition={{
                                                    duration: 0.8,
                                                    delay: catIdx * 0.1 + skillIdx * 0.08,
                                                    ease: 'easeOut',
                                                }}
                                            />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
