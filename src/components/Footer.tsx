import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi';
import { useI18n } from '../i18n';

const socials = [
    { icon: <FiGithub size={18} />, href: 'https://github.com/kdo-vini', label: 'GitHub' },
    { icon: <FiLinkedin size={18} />, href: 'https://linkedin.com/in/itsvinigc', label: 'LinkedIn' },
    { icon: <FiMail size={18} />, href: 'mailto:kdo.vini@gmail.com', label: 'Email' },
];

export default function Footer() {
    const { t } = useI18n();

    return (
        <footer className="border-t border-black/5 bg-base-800">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-10 sm:flex-row sm:justify-between">
                <p className="text-sm text-text-muted">
                    © {new Date().getFullYear()}{' '}
                    <span className="font-medium text-text-secondary">Vinicius Nascimento</span>.{' '}
                    {t('footer.rights')}
                </p>

                <div className="flex gap-4">
                    {socials.map((s) => (
                        <a
                            key={s.label}
                            href={s.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.label}
                            className="text-text-muted transition-colors duration-200 hover:text-primary-600"
                        >
                            {s.icon}
                        </a>
                    ))}
                </div>
            </div>
        </footer>
    );
}
