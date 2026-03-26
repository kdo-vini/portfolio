import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import { useI18n, type Lang } from '../i18n';

const navKeys = [
    { key: 'nav.home' as const, href: '#hero' },
    { key: 'nav.projects' as const, href: '#projects' },
    { key: 'nav.about' as const, href: '#about' },
    { key: 'nav.skills' as const, href: '#skills' },
    { key: 'nav.experience' as const, href: '#experience' },
    { key: 'nav.contact' as const, href: '#contact' },
];

function BrFlag({ size = 20 }: { size?: number }) {
    const h = Math.round(size * 0.7);
    return (
        <svg width={size} height={h} viewBox="0 0 20 14" className="rounded-[2px]">
            <rect width="20" height="14" fill="#009739" />
            <polygon points="10,1 19,7 10,13 1,7" fill="#FEDD00" />
            <circle cx="10" cy="7" r="3" fill="#012169" />
        </svg>
    );
}

function UsFlag({ size = 20 }: { size?: number }) {
    const h = Math.round(size * 0.7);
    return (
        <svg width={size} height={h} viewBox="0 0 20 14" className="rounded-[2px]">
            <rect width="20" height="14" fill="#B22234" />
            <rect y="2" width="20" height="2" fill="#fff" />
            <rect y="6" width="20" height="2" fill="#fff" />
            <rect y="10" width="20" height="2" fill="#fff" />
            <rect width="8" height="8" fill="#3C3B6E" />
        </svg>
    );
}

const langOptions: { code: Lang; label: string; Flag: typeof BrFlag }[] = [
    { code: 'en', label: 'English', Flag: UsFlag },
    { code: 'pt', label: 'Português', Flag: BrFlag },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [langOpen, setLangOpen] = useState(false);
    const langRef = useRef<HTMLDivElement>(null);
    const { lang, toggle, t } = useI18n();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    useEffect(() => {
        const handleClickOutside = (e: MouseEvent) => {
            if (langRef.current && !langRef.current.contains(e.target as Node)) {
                setLangOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleClick = (href: string) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: 'smooth' });
    };

    const currentLang = langOptions.find((o) => o.code === lang)!;

    return (
        <>
            <motion.nav
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-sm' : 'bg-transparent'
                    }`}
            >
                <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                    {/* Logo */}
                        <a
                            href="#hero"
                            onClick={(e) => {
                                e.preventDefault();
                                handleClick('#hero');
                            }}
                            className="text-xl font-bold tracking-tight"
                        >
                            <span className="gradient-text">vinicius</span>
                            <span className="text-text-muted">.tech</span>
                        </a>

                    {/* Desktop Links */}
                    <ul className="hidden items-center gap-8 md:flex">
                        {navKeys.map((link) => (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleClick(link.href);
                                    }}
                                    className="text-sm font-medium text-text-secondary transition-colors duration-200 hover:text-text-primary"
                                >
                                    {t(link.key)}
                                </a>
                            </li>
                        ))}
                    </ul>

                    {/* Lang Dropdown + CTA + Hamburger */}
                    <div className="flex items-center gap-3">
                        {/* Language Dropdown */}
                        <div className="relative" ref={langRef}>
                            <button
                                onClick={() => setLangOpen((v) => !v)}
                                className="flex items-center gap-2 rounded-full border border-black/8 bg-white/50 px-3 py-1.5 text-xs font-medium text-text-secondary backdrop-blur-sm transition-all duration-200 hover:border-black/15 hover:bg-white/70"
                                aria-label="Select language"
                                aria-expanded={langOpen}
                            >
                                <currentLang.Flag size={18} />
                                <span>{currentLang.code.toUpperCase()}</span>
                                <motion.span
                                    animate={{ rotate: langOpen ? 180 : 0 }}
                                    transition={{ duration: 0.2 }}
                                    className="ml-0.5"
                                >
                                    <FiChevronDown size={12} />
                                </motion.span>
                            </button>

                            <AnimatePresence>
                                {langOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -8, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -8, scale: 0.95 }}
                                        transition={{ duration: 0.15, ease: 'easeOut' }}
                                        className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl border border-black/8 bg-white/95 shadow-xl shadow-black/8 backdrop-blur-xl"
                                    >
                                        {langOptions.map((option) => {
                                            const isActive = option.code === lang;
                                            return (
                                                <button
                                                    key={option.code}
                                                    onClick={() => {
                                                        if (!isActive) toggle();
                                                        setLangOpen(false);
                                                    }}
                                                    className={`flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium transition-all duration-150 ${isActive
                                                            ? 'bg-primary-500/10 text-primary-600'
                                                            : 'text-text-secondary hover:bg-black/3 hover:text-text-primary'
                                                        }`}
                                                >
                                                    <option.Flag size={20} />
                                                    <span className="flex-1">{option.label}</span>
                                                    {isActive && (
                                                        <motion.div
                                                            layoutId="langCheck"
                                                            className="h-1.5 w-1.5 rounded-full bg-primary-500"
                                                        />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <a
                            href="#contact"
                            onClick={(e) => {
                                e.preventDefault();
                                handleClick('#contact');
                            }}
                            className="hidden rounded-full bg-accent-400 px-5 py-2 text-sm font-semibold text-white transition-all duration-200 hover:bg-accent-500 hover:shadow-lg hover:shadow-black/10 md:inline-block"
                        >
                            {t('nav.cta')}
                        </a>
                        <button
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="text-text-primary md:hidden"
                            aria-label="Toggle menu"
                        >
                            {mobileOpen ? <FiX size={24} /> : <FiMenu size={24} />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.25 }}
                        className="glass-strong fixed inset-x-0 top-[72px] z-40 border-b border-black/5 px-6 pb-6 pt-2 md:hidden"
                    >
                        <ul className="flex flex-col gap-1">
                            {navKeys.map((link, i) => (
                                <motion.li
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                >
                                    <a
                                        href={link.href}
                                        onClick={(e) => {
                                            e.preventDefault();
                                            handleClick(link.href);
                                        }}
                                        className="block rounded-lg px-4 py-3 text-sm font-medium text-text-secondary transition-colors hover:bg-black/3 hover:text-text-primary"
                                    >
                                        {t(link.key)}
                                    </a>
                                </motion.li>
                            ))}
                            <li className="mt-2">
                                <a
                                    href="#contact"
                                    onClick={(e) => {
                                        e.preventDefault();
                                        handleClick('#contact');
                                    }}
                                    className="block rounded-full bg-accent-400 px-5 py-3 text-center text-sm font-semibold text-white"
                                >
                                    {t('nav.cta')}
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
