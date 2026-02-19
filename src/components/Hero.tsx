import { useState, useEffect, useCallback } from 'react';
import { motion, type Variants } from 'framer-motion';
import { FiArrowDown } from 'react-icons/fi';
import { useI18n } from '../i18n';

/* ── Typing animation hook ── */
function useTypingEffect(texts: string[], typingSpeed = 60, deletingSpeed = 35, pauseMs = 2200) {
    const [displayed, setDisplayed] = useState('');
    const [textIdx, setTextIdx] = useState(0);
    const [charIdx, setCharIdx] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const current = texts[textIdx];

        if (!isDeleting && charIdx < current.length) {
            const timer = setTimeout(() => {
                setDisplayed(current.slice(0, charIdx + 1));
                setCharIdx(charIdx + 1);
            }, typingSpeed);
            return () => clearTimeout(timer);
        }

        if (!isDeleting && charIdx === current.length) {
            const timer = setTimeout(() => setIsDeleting(true), pauseMs);
            return () => clearTimeout(timer);
        }

        if (isDeleting && charIdx > 0) {
            const timer = setTimeout(() => {
                setDisplayed(current.slice(0, charIdx - 1));
                setCharIdx(charIdx - 1);
            }, deletingSpeed);
            return () => clearTimeout(timer);
        }

        if (isDeleting && charIdx === 0) {
            setIsDeleting(false);
            setTextIdx((textIdx + 1) % texts.length);
        }
    }, [charIdx, isDeleting, textIdx, texts, typingSpeed, deletingSpeed, pauseMs]);

    return displayed;
}

/* ── Floating shapes ── */
const floatingShapes = [
    { size: 280, x: '10%', y: '20%', delay: 0, gradient: 'from-primary-400/12 to-primary-600/5' },
    { size: 200, x: '75%', y: '15%', delay: 1.5, gradient: 'from-primary-500/8 to-primary-400/4' },
    { size: 150, x: '60%', y: '70%', delay: 3, gradient: 'from-primary-400/10 to-transparent' },
    { size: 100, x: '20%', y: '75%', delay: 2, gradient: 'from-primary-500/6 to-transparent' },
];

const containerVariants: Variants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    visible: {
        opacity: 1,
        y: 0,
        filter: 'blur(0px)',
        transition: { duration: 0.7, ease: 'easeOut' },
    },
};

export default function Hero() {
    const { t } = useI18n();
    const roles = [t('hero.role1'), t('hero.role2'), t('hero.role3'), t('hero.role4')];
    const typedRole = useTypingEffect(roles, 55, 30, 2400);
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: React.MouseEvent) => {
        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        setMousePos({
            x: ((e.clientX - rect.left) / rect.width - 0.5) * 30,
            y: ((e.clientY - rect.top) / rect.height - 0.5) * 30,
        });
    }, []);

    const scrollToProjects = () => {
        document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
    };

    const scrollToContact = () => {
        document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section
            id="hero"
            className="gradient-bg relative flex min-h-screen items-center justify-center overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            {/* Floating Shapes */}
            {floatingShapes.map((shape, i) => (
                <motion.div
                    key={i}
                    className={`absolute rounded-full bg-gradient-to-br ${shape.gradient} blur-3xl`}
                    style={{
                        width: shape.size,
                        height: shape.size,
                        left: shape.x,
                        top: shape.y,
                    }}
                    animate={{
                        x: mousePos.x * (0.5 + i * 0.2),
                        y: mousePos.y * (0.5 + i * 0.2),
                    }}
                    transition={{ type: 'spring', damping: 30, stiffness: 80 }}
                >
                    <motion.div
                        className="h-full w-full rounded-full"
                        animate={{ y: [0, -12, 6, 0], rotate: [0, 1, -1, 0] }}
                        transition={{
                            duration: 6,
                            repeat: Infinity,
                            delay: shape.delay,
                            ease: 'easeInOut',
                        }}
                    />
                </motion.div>
            ))}

            {/* Grid Overlay */}
            <div
                className="absolute inset-0 opacity-[0.04]"
                style={{
                    backgroundImage:
                        'linear-gradient(rgba(0,0,0,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.06) 1px, transparent 1px)',
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-4xl px-6">
                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                    {/* Wave emoji + greeting */}
                    <motion.div variants={itemVariants} className="mb-2">
                        <motion.span
                            className="mr-2 inline-block text-4xl sm:text-5xl"
                            animate={{ rotate: [0, 14, -8, 14, -4, 10, 0] }}
                            transition={{ duration: 2.2, delay: 0.8, ease: 'easeInOut' }}
                        >
                            👋
                        </motion.span>
                    </motion.div>

                    {/* Main headline */}
                    <motion.h1
                        variants={itemVariants}
                        className="text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-5xl md:text-6xl"
                    >
                        {t('hero.greeting')}{' '}
                        <span className="gradient-text">{t('hero.name')}</span>
                        <span className="text-text-muted">,</span>
                    </motion.h1>

                    {/* Nickname */}
                    <motion.p
                        variants={itemVariants}
                        className="mt-2 text-xl font-medium text-text-secondary sm:text-2xl"
                    >
                        {t('hero.nickname')}
                    </motion.p>

                    {/* Typing role */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-6 flex items-center gap-2"
                    >
                        <span className="h-3 w-3 rounded-full bg-green-500 shadow-sm shadow-green-500/30" />
                        <span className="font-mono text-sm tracking-wide text-text-muted sm:text-base">
                            {typedRole}
                            <span className="typing-cursor ml-0.5 inline-block h-5 w-0.5 translate-y-0.5 bg-primary-500" />
                        </span>
                    </motion.div>

                    {/* Description */}
                    <motion.p
                        variants={itemVariants}
                        className="mt-8 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg"
                    >
                        {t('hero.description')}
                    </motion.p>

                    {/* CTAs */}
                    <motion.div
                        variants={itemVariants}
                        className="mt-10 flex flex-col items-start gap-4 sm:flex-row"
                    >
                        <button
                            onClick={scrollToProjects}
                            className="group relative rounded-full bg-accent-400 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-500 hover:shadow-xl hover:shadow-accent-400/15"
                        >
                            <span className="relative z-10">{t('hero.cta1')}</span>
                        </button>
                        <button
                            onClick={scrollToContact}
                            className="rounded-full border border-black/10 bg-white/60 px-8 py-3.5 text-sm font-semibold text-text-primary backdrop-blur-sm transition-all duration-300 hover:border-black/20 hover:bg-white/80"
                        >
                            {t('hero.cta2')}
                        </button>
                    </motion.div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                <FiArrowDown className="text-text-muted" size={20} />
            </motion.div>
        </section>
    );
}
