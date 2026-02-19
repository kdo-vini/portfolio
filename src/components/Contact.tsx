import { useState, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeading from './SectionHeading';
import { FiSend, FiCheck, FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useI18n } from '../i18n';

interface FormData {
    name: string;
    email: string;
    message: string;
}

interface Errors {
    name?: string;
    email?: string;
    message?: string;
}

const socialLinks = [
    {
        icon: <FiGithub size={20} />,
        label: 'GitHub',
        href: 'https://github.com/kdo-vini',
        handle: '@kdo-vini',
    },
    {
        icon: <FiLinkedin size={20} />,
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/itsvinigc',
        handle: 'itsvinigc',
    },
    {
        icon: <FiMail size={20} />,
        label: 'Email',
        href: 'mailto:kdo.vini@gmail.com',
        handle: 'kdo.vini@gmail.com',
    },
];

export default function Contact() {
    const { t } = useI18n();

    const validate = (data: FormData): Errors => {
        const errors: Errors = {};
        if (!data.name.trim()) errors.name = t('contact.name.error');
        if (!data.email.trim()) {
            errors.email = t('contact.email.error');
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
            errors.email = t('contact.email.invalid');
        }
        if (!data.message.trim()) {
            errors.message = t('contact.message.error');
        } else if (data.message.trim().length < 10) {
            errors.message = t('contact.message.min');
        }
        return errors;
    };

    const [form, setForm] = useState<FormData>({
        name: '',
        email: '',
        message: '',
    });
    const [errors, setErrors] = useState<Errors>({});
    const [submitted, setSubmitted] = useState(false);
    const [touched, setTouched] = useState<Set<string>>(new Set());

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));

        if (touched.has(name)) {
            const newErrors = validate({ ...form, [name]: value });
            setErrors((prev) => ({
                ...prev,
                [name]: newErrors[name as keyof Errors],
            }));
        }
    };

    const handleBlur = (
        e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name } = e.target;
        setTouched((prev) => new Set(prev).add(name));
        const newErrors = validate(form);
        setErrors((prev) => ({
            ...prev,
            [name]: newErrors[name as keyof Errors],
        }));
    };

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        const validationErrors = validate(form);
        setErrors(validationErrors);
        setTouched(new Set(['name', 'email', 'message']));

        if (Object.keys(validationErrors).length === 0) {
            const subject = encodeURIComponent(
                `Portfolio Contact from ${form.name}`
            );
            const body = encodeURIComponent(
                `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
            );
            window.open(
                `mailto:kdo.vini@gmail.com?subject=${subject}&body=${body}`,
                '_blank'
            );
            setSubmitted(true);
            setTimeout(() => {
                setSubmitted(false);
                setForm({ name: '', email: '', message: '' });
                setTouched(new Set());
            }, 3000);
        }
    };

    const inputClasses = (field: keyof Errors) =>
        `w-full rounded-xl border bg-white/60 px-4 py-3 text-sm text-text-primary placeholder-text-muted outline-none transition-all duration-200 focus:ring-2 ${errors[field]
            ? 'border-red-400/50 focus:ring-red-400/20'
            : 'border-black/8 focus:border-primary-500/50 focus:ring-primary-500/15'
        }`;

    return (
        <section id="contact" className="relative py-24 sm:py-32">
            <div className="absolute inset-0 -z-10 bg-gradient-to-b from-base-900 via-base-800/60 to-base-900" />

            <div className="mx-auto max-w-7xl px-6">
                <SectionHeading
                    title={t('contact.title')}
                    subtitle={t('contact.subtitle')}
                />

                <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-5">
                    {/* Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.5 }}
                        className="glass space-y-5 rounded-2xl p-6 sm:p-8 lg:col-span-3"
                    >
                        <div>
                            <label
                                htmlFor="name"
                                className="mb-1.5 block text-sm font-medium text-text-secondary"
                            >
                                {t('contact.name')}
                            </label>
                            <input
                                id="name"
                                name="name"
                                type="text"
                                value={form.name}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder={t('contact.name.placeholder')}
                                className={inputClasses('name')}
                            />
                            <AnimatePresence>
                                {errors.name && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        className="mt-1.5 text-xs text-red-400"
                                    >
                                        {errors.name}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="mb-1.5 block text-sm font-medium text-text-secondary"
                            >
                                {t('contact.email')}
                            </label>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                value={form.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder="you@example.com"
                                className={inputClasses('email')}
                            />
                            <AnimatePresence>
                                {errors.email && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        className="mt-1.5 text-xs text-red-400"
                                    >
                                        {errors.email}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>

                        <div>
                            <label
                                htmlFor="message"
                                className="mb-1.5 block text-sm font-medium text-text-secondary"
                            >
                                {t('contact.message')}
                            </label>
                            <textarea
                                id="message"
                                name="message"
                                rows={5}
                                value={form.message}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                placeholder={t('contact.message.placeholder')}
                                className={`${inputClasses('message')} resize-none`}
                            />
                            <AnimatePresence>
                                {errors.message && (
                                    <motion.p
                                        initial={{ opacity: 0, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -4 }}
                                        className="mt-1.5 text-xs text-red-400"
                                    >
                                        {errors.message}
                                    </motion.p>
                                )}
                            </AnimatePresence>
                        </div>

                        <button
                            type="submit"
                            disabled={submitted}
                            className="group relative flex w-full items-center justify-center gap-2 rounded-xl bg-accent-400 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-accent-500 hover:shadow-lg hover:shadow-black/10 disabled:opacity-60"
                        >
                            <AnimatePresence mode="wait">
                                {submitted ? (
                                    <motion.span
                                        key="sent"
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="flex items-center gap-2"
                                    >
                                        <FiCheck size={18} /> {t('contact.sent')}
                                    </motion.span>
                                ) : (
                                    <motion.span
                                        key="send"
                                        className="flex items-center gap-2"
                                    >
                                        <FiSend size={16} /> {t('contact.send')}
                                    </motion.span>
                                )}
                            </AnimatePresence>
                        </button>
                    </motion.form>

                    {/* Info Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="glass flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-2"
                    >
                        <div>
                            <h3 className="mb-2 text-lg font-bold text-text-primary">
                                {t('contact.card.title')}
                            </h3>
                            <p className="text-sm leading-relaxed text-text-muted">
                                {t('contact.card.text')}
                            </p>
                        </div>

                        <div className="mt-8 space-y-4">
                            {socialLinks.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-3 rounded-xl border border-black/5 bg-white/40 px-4 py-3 text-text-secondary transition-all duration-200 hover:border-primary-500/30 hover:bg-white/60 hover:text-primary-600"
                                >
                                    {link.icon}
                                    <div>
                                        <p className="text-sm font-medium">{link.label}</p>
                                        <p className="text-xs text-text-muted">{link.handle}</p>
                                    </div>
                                </a>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
