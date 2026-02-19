import { motion } from 'framer-motion';

interface Props {
    title: string;
    subtitle?: string;
}

export default function SectionHeading({ title, subtitle }: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="mb-16 text-center"
        >
            <h2 className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {title}
            </h2>
            {subtitle && (
                <p className="mt-3 text-base text-text-muted sm:text-lg">{subtitle}</p>
            )}
            <div className="mx-auto mt-4 h-1 w-12 rounded-full bg-gradient-to-r from-primary-500 to-accent-400" />
        </motion.div>
    );
}
