import { motion } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { FiCode, FiServer, FiZap, FiAward } from 'react-icons/fi';
import { useI18n } from '../i18n';

export default function About() {
    const { t } = useI18n();

    const stats = [
        { icon: <FiCode size={20} />, value: '10+', label: t('about.stat1') },
        { icon: <FiServer size={20} />, value: '3', label: t('about.stat2') },
        { icon: <FiZap size={20} />, value: '3+', label: t('about.stat3') },
        { icon: <FiAward size={20} />, value: 'B2/C1', label: t('about.stat4') },
    ];

    return (
        <section id="about" className="relative py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading
                    title={t('about.title')}
                    subtitle={t('about.subtitle')}
                />

                <div className="grid items-center gap-12 lg:grid-cols-2">
                    {/* Text Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6 }}
                    >
                        <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
                            {t('about.p1').split('<strong>').map((part, i) => {
                                if (i === 0) return part.replace(/<[^>]+>/g, '');
                                const [bold, rest] = part.split('</strong>');
                                if (rest?.includes('<a>')) {
                                    const [before, afterA] = rest.split('<a>');
                                    const [linkText, afterLink] = afterA.split('</a>');
                                    return (
                                        <span key={i}>
                                            <span className="font-semibold text-text-primary">{bold}</span>
                                            {before}
                                            <a
                                                href="https://techneia.com.br/"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="gradient-text font-semibold hover:underline"
                                            >
                                                {linkText}
                                            </a>
                                            {afterLink}
                                        </span>
                                    );
                                }
                                return (
                                    <span key={i}>
                                        <span className="font-semibold text-text-primary">{bold}</span>
                                        {rest?.replace(/<[^>]+>/g, '')}
                                    </span>
                                );
                            })}
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
                            {t('about.p2').split('<accent>').map((part, i) => {
                                if (i === 0) return part;
                                const [accent, rest] = part.split('</accent>');
                                return (
                                    <span key={i}>
                                        <span className="font-semibold text-accent-400">{accent}</span>
                                        {rest}
                                    </span>
                                );
                            })}
                        </p>
                        <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
                            {t('about.p3').split('<medium>').map((part, i) => {
                                if (i === 0) return part;
                                const [medium, rest] = part.split('</medium>');
                                return (
                                    <span key={i}>
                                        <span className="font-medium text-text-primary">{medium}</span>
                                        {rest}
                                    </span>
                                );
                            })}
                        </p>
                    </motion.div>

                    {/* Visual Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="flex flex-col gap-6"
                    >
                        {/* Decorative Card */}
                        <div className="glass rounded-2xl p-8">
                            <div className="mb-4 inline-block rounded-full bg-primary-600/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary-600">
                                {t('about.philosophy')}
                            </div>
                            <p className="text-lg font-medium italic leading-relaxed text-text-primary">
                                {t('about.quote')}
                            </p>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.3 + i * 0.1 }}
                                    className="glass rounded-xl p-4 text-center"
                                >
                                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-primary-600/10 text-primary-600">
                                        {stat.icon}
                                    </div>
                                    <p className="text-xl font-bold text-text-primary sm:text-2xl">
                                        {stat.value}
                                    </p>
                                    <p className="mt-1 text-xs text-text-muted">{stat.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
