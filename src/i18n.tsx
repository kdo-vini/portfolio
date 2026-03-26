import { createContext, useContext, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'pt';

const dict = {
    // Navbar
    'nav.home': { en: 'Home', pt: 'Início' },
    'nav.projects': { en: 'Projects', pt: 'Projetos' },
    'nav.about': { en: 'About', pt: 'Sobre' },
    'nav.skills': { en: 'Skills', pt: 'Habilidades' },
    'nav.experience': { en: 'Experience', pt: 'Experiência' },
    'nav.contact': { en: 'Contact', pt: 'Contato' },
    'nav.cta': { en: "Let's Talk", pt: 'Fale Comigo' },

    // Hero
    'hero.greeting': { en: "Hey! I'm", pt: 'Oi! Eu sou o' },
    'hero.name': { en: 'Vinicius', pt: 'Vinicius' },
    'hero.nickname': {
        en: 'but you can call me Vini.',
        pt: 'mas pode me chamar de Vini.',
    },
    'hero.description': {
        en: "I'm a Support Engineer & Tech Founder who loves turning ideas into products that actually work. Currently building innovative solutions at Téchne and actively seeking new challenges to make an impact.",
        pt: 'Sou Analista de Suporte Enterprise e Fundador Tech que ama transformar ideias em produtos que realmente funcionam. Atualmente construindo soluções inovadoras na Téchne e procurando ativamente por novos desafios para gerar impacto.',
    },
    'hero.cta1': { en: 'See What I Build', pt: 'Veja o Que Eu Construo' },
    'hero.cta2': { en: "Let's Chat", pt: 'Bora Conversar' },
    'hero.role1': { en: 'Actively Seeking New Challenges', pt: 'Procurando Novos Desafios' },
    'hero.role2': { en: 'Founder & Dev @ Téchne', pt: 'Fundador & Dev @ Téchne' },
    'hero.role3': { en: 'Building SaaS products', pt: 'Construindo produtos SaaS' },
    'hero.role4': { en: 'AI & Automation Enthusiast', pt: 'Entusiasta de IA & Automação' },

    // Projects
    'projects.title': { en: 'Featured Projects', pt: 'Projetos em Destaque' },
    'projects.subtitle': {
        en: "From systems to websites — here's what I've been building.",
        pt: 'De sistemas a websites — veja o que venho construindo.',
    },
    'projects.all': { en: 'All Projects', pt: 'Todos' },

    // Project data
    'zelo.tagline': {
        en: 'Cloud Point of Sale System for Small Businesses',
        pt: 'Sistema de Ponto de Venda na Nuvem para Pequenos Negócios',
    },
    'zelo.description': {
        en: 'A complete cloud-based POS SaaS built for small businesses — lanchonetes, restaurants, and retail. Features intuitive order management, real-time stock control, credit tracking, non-fiscal receipt printing, and comprehensive financial reporting. R$59.90/month with 30-day free trial.',
        pt: 'Um SaaS de PDV completo na nuvem para pequenos negócios — lanchonetes, restaurantes e comércio. Gestão de pedidos intuitiva, controle de estoque em tempo real, sistema de fiado, impressão de cupons não fiscais e relatórios financeiros completos. R$59,90/mês com 30 dias grátis.',
    },
    'zelo.h1': { en: 'Full inventory management with real-time stock tracking', pt: 'Gestão completa de estoque com rastreamento em tempo real' },
    'zelo.h2': { en: 'Credit system with customer balance tracking', pt: 'Sistema de fiado com acompanhamento de saldo por cliente' },
    'zelo.h3': { en: 'Non-fiscal receipt printing integration', pt: 'Integração com impressão de cupom não fiscal' },
    'zelo.h4': { en: 'Financial reporting dashboard with discount analytics', pt: 'Dashboard de relatórios financeiros com análise de descontos' },
    'zelo.h5': { en: 'Subscription billing via Stripe', pt: 'Cobrança de assinatura via Stripe' },
    'zelo.h6': { en: 'Admin panel with role-based access control', pt: 'Painel admin com controle de acesso por cargo' },

    'midas.tagline': {
        en: 'AI-Powered Personal Finance MicroSaaS',
        pt: 'MicroSaaS de Finanças Pessoais com IA',
    },
    'midas.description': {
        en: 'A personal finance micro-SaaS that leverages AI to help users manage their money smarter. Features a premium black & gold luxury UI, intelligent spending insights, and automated financial tracking — built as a lean, focused product under the Téchne umbrella.',
        pt: 'Um micro-SaaS de finanças pessoais que usa IA para ajudar usuários a gerenciar seu dinheiro de forma inteligente. Design premium preto & dourado, insights inteligentes de gastos e rastreamento financeiro automatizado — construído como um produto enxuto sob a Téchne.',
    },
    'midas.h1': { en: 'AI-driven personal finance insights and tracking', pt: 'Insights e rastreamento financeiro com IA' },
    'midas.h2': { en: 'Premium black & gold luxury UI design', pt: 'Design premium preto & dourado de luxo' },
    'midas.h3': { en: 'Built as a lean micro-SaaS for fast deployment', pt: 'Construído como micro-SaaS enxuto para deploy rápido' },
    'midas.h4': { en: 'Smart spending analysis and recommendations', pt: 'Análise inteligente de gastos e recomendações' },

    'techneia.tagline': {
        en: 'Téchne Corporate Website & Brand Identity',
        pt: 'Website Corporativo & Identidade Visual da Téchne',
    },
    'techneia.description': {
        en: 'Designed and developed the corporate website for Téchne — my tech company. A modern, conversion-optimized landing page showcasing SaaS products, IT support services, and company mission with WhatsApp integration and Calendly booking.',
        pt: 'Projetei e desenvolvi o site corporativo da Téchne — minha empresa de tecnologia. Uma landing page moderna e otimizada para conversão, apresentando produtos SaaS, serviços de suporte de TI e a missão da empresa com integração WhatsApp e agendamento Calendly.',
    },
    'techneia.h1': { en: 'Conversion-optimized layout with clear CTAs', pt: 'Layout otimizado para conversão com CTAs claros' },
    'techneia.h2': { en: 'WhatsApp & Calendly integration for lead capture', pt: 'Integração WhatsApp & Calendly para captura de leads' },
    'techneia.h3': { en: 'SEO-optimized with Schema.org markup', pt: 'SEO otimizado com marcação Schema.org' },
    'techneia.h4': { en: 'Mobile-first responsive design', pt: 'Design responsivo mobile-first' },

    'donutopia.tagline': {
        en: 'Landing Page for Artisan Donut Shop',
        pt: 'Landing Page para Donuts Artesanais',
    },
    'donutopia.description': {
        en: 'A charming and functional landing page for Donutopia, an artisan donut shop in Promissão-SP. Product showcase with mouth-watering visuals, menu integration, and seamless connection to sales channels.',
        pt: 'Landing page charmosa e funcional para a Donutopia, loja de donuts artesanais em Promissão-SP. Vitrine de produtos com visuais irresistíveis, integração com cardápio e conexão com canais de venda.',
    },
    'donutopia.h1': { en: 'Product showcase with appetizing visual design', pt: 'Vitrine de produtos com design visual apetitoso' },
    'donutopia.h2': { en: 'Local SEO optimization for Promissão-SP', pt: 'Otimização de SEO local para Promissão-SP' },
    'donutopia.h3': { en: 'Sales channel integration', pt: 'Integração com canais de venda' },
    'donutopia.h4': { en: 'Mobile-first responsive layout', pt: 'Layout responsivo mobile-first' },

    'opendoors.tagline': {
        en: 'Premium Agency Website with Interactive Animations',
        pt: 'Site Premium de Agência com Animações Interativas',
    },
    'opendoors.description': {
        en: 'A premium institutional website for OpenDoors Agency, featuring an interactive door-opening animation triggered on scroll. The most technically complex website in the portfolio, showcasing expertise in advanced CSS/JS animations and creative storytelling.',
        pt: 'Site institucional premium para a OpenDoors Agência, com animação interativa de porta que abre no scroll. O site mais complexo tecnicamente do portfólio, demonstrando expertise em animações avançadas de CSS/JS e storytelling criativo.',
    },
    'opendoors.h1': { en: 'Interactive door-opening scroll animation', pt: 'Animação interativa de porta no scroll' },
    'opendoors.h2': { en: 'Advanced CSS/JS animation expertise', pt: 'Expertise em animações avançadas CSS/JS' },
    'opendoors.h3': { en: 'Premium institutional design', pt: 'Design institucional premium' },
    'opendoors.h4': { en: 'Creative storytelling through interaction', pt: 'Storytelling criativo através de interação' },

    'dcasa.tagline': {
        en: 'Elegant Landing Page for Cookie Brand',
        pt: 'Landing Page Elegante para Marca de Cookies',
    },
    'dcasa.description': {
        en: 'An elegant and conversion-focused landing page for DCasa Cookies. Showcases the product line with a focus on visual appeal and seamless WhatsApp ordering integration for direct customer conversion.',
        pt: 'Landing page elegante e focada em conversão para a DCasa Cookies. Apresenta a linha de produtos com foco em apelo visual e integração com pedidos via WhatsApp para conversão direta.',
    },
    'dcasa.h1': { en: 'Product-focused visual design', pt: 'Design visual focado no produto' },
    'dcasa.h2': { en: 'WhatsApp ordering integration', pt: 'Integração de pedidos via WhatsApp' },
    'dcasa.h3': { en: 'High-conversion landing page layout', pt: 'Layout de landing page com alta conversão' },
    'dcasa.h4': { en: 'Warm, appetizing brand aesthetic', pt: 'Estética de marca acolhedora e apetitosa' },

    // About
    'about.title': { en: 'About Me', pt: 'Sobre Mim' },
    'about.subtitle': { en: 'The story behind the code.', pt: 'A história por trás do código.' },
    'about.p1': {
        en: "I'm <strong>Vinicius Nascimento</strong> — a <strong>Technical Support Engineer</strong> with enterprise experience and founder of <a>Téchne</a>, a tech company delivering AI-powered SaaS products and IT support services. I'm actively seeking new opportunities where I can leverage my technical depth and entrepreneurial mindset.",
        pt: "Sou <strong>Vinicius Nascimento</strong> — um <strong>Engenheiro de Suporte Técnico</strong> com experiência empresarial e fundador da <a>Téchne</a>, uma empresa de tecnologia que entrega produtos SaaS com IA e serviços de suporte de TI. Estou procurando ativamente por novas oportunidades onde possa aplicar minha profundidade técnica e mentalidade empreendedora.",
    },
    'about.p2': {
        en: 'Throughout my career, I\'ve owned end-to-end enterprise support cases in cloud and Windows environments — deep troubleshooting with tools like Splunk, Procmon, Event Viewer, and others. At Téchne, I maintain <accent>Téchne Pilot</accent> (an AI chatbot platform for WhatsApp & Instagram) and <accent>Zelo PDV</accent> (a cloud POS system for small businesses) from the ground up. Today, I\'m looking for roles where I can drive technical excellence and scale innovative solutions.',
        pt: 'Ao longo da minha carreira, fui responsável por casos de suporte empresarial de ponta a ponta em ambientes cloud e Windows — troubleshooting profundo com ferramentas como Splunk, Procmon, Event Viewer, e outros. Na Téchne, mantenho o <accent>Téchne Pilot</accent> (plataforma de chatbot IA para WhatsApp & Instagram) e o <accent>Zelo PDV</accent> (sistema de PDV na nuvem para pequenos negócios) do zero. Hoje, procuro por oportunidades onde possa impulsionar excelência técnica e escalar soluções inovadoras.',
    },
    'about.p3': {
        en: "I hold a degree in <medium>Systems Analysis and Development</medium> from FATEC, and I'm passionate about bridging the gap between technical depth and business impact — whether that means scaling a SaaS product, automating workflows with LLMs, or resolving a critical enterprise support case.",
        pt: 'Sou formado em <medium>Análise e Desenvolvimento de Sistemas</medium> pela FATEC, e sou apaixonado por conectar profundidade técnica com impacto de negócios — seja escalando um produto SaaS, automatizando workflows com LLMs, ou resolvendo um caso crítico de suporte empresarial.',
    },
    'about.philosophy': { en: 'My Philosophy', pt: 'Minha Filosofia' },
    'about.quote': {
        en: '"Ship products that solve real problems. Automate everything that can be automated. Support every user like they\'re your only customer."',
        pt: '"Lance produtos que resolvam problemas reais. Automatize tudo que pode ser automatizado. Atenda cada usuário como se fosse seu único cliente."',
    },
    'about.stat1': { en: 'Projects Shipped', pt: 'Projetos Entregues' },
    'about.stat2': { en: 'SaaS Products', pt: 'Produtos SaaS' },
    'about.stat3': { en: 'Years in Tech', pt: 'Anos em Tech' },
    'about.stat4': { en: 'English (TOEIC)', pt: 'Inglês (TOEIC)' },

    // Skills
    'skills.title': { en: 'Skills & Tools', pt: 'Habilidades & Ferramentas' },
    'skills.subtitle': {
        en: 'Technologies I work with daily.',
        pt: 'Tecnologias com as quais trabalho diariamente.',
    },

    // Experience
    'exp.title': { en: 'Experience', pt: 'Experiência' },
    'exp.subtitle': {
        en: 'My journey building products and solving problems.',
        pt: 'Minha jornada construindo produtos e resolvendo problemas.',
    },
    'exp.education': { en: 'Education', pt: 'Formação' },
    'exp.certifications': { en: 'Certifications', pt: 'Certificações' },
    'exp.languages': { en: 'Languages', pt: 'Idiomas' },
    'exp.portuguese': { en: 'Portuguese (Native)', pt: 'Português (Nativo)' },
    'exp.english': { en: 'English (B2/C1)', pt: 'Inglês (B2/C1)' },

    // Experience entries
    'exp.hyland.title': { en: 'Cloud Support Analyst', pt: 'Analista de Suporte Cloud' },
    'exp.hyland.desc': {
        en: 'Own end-to-end enterprise support cases, performing deep troubleshooting, root cause analysis, and resolution or escalation. Work closely with Engineering and Product teams to troubleshoot defects and improve platform reliability. Ensure compliance with cloud security and change control policies.',
        pt: 'Responsável por casos de suporte empresarial de ponta a ponta, realizando troubleshooting profundo, análise de causa raiz e resolução ou escalonamento. Trabalho com equipes de Engenharia e Produto para resolver defeitos e melhorar a confiabilidade da plataforma.',
    },
    'exp.techne.title': { en: 'Founder & Full-Stack Developer', pt: 'Fundador & Desenvolvedor Full-Stack' },
    'exp.techne.desc': {
        en: 'Founded a tech company delivering AI-powered SaaS products and IT support services. Built Téchne Pilot (AI chatbot platform for WhatsApp/Instagram) and Zelo PDV (cloud POS system). Handle everything from product development to client relations and business strategy.',
        pt: 'Fundei uma empresa de tecnologia que entrega produtos SaaS com IA e serviços de suporte de TI. Construí o Téchne Pilot (plataforma de chatbot IA para WhatsApp/Instagram) e o Zelo PDV (sistema PDV na nuvem). Cuido de tudo, do desenvolvimento de produto às relações com clientes e estratégia de negócios.',
    },
    'exp.outlier.title': { en: 'Generative AI Analyst', pt: 'Analista de IA Generativa' },
    'exp.outlier.desc': {
        en: 'Evaluated and classified AI responses based on accuracy and relevance. Provided structured feedback and communicated with teams to refine AI models and improve output quality.',
        pt: 'Avaliei e classifiquei respostas de IA com base em precisão e relevância. Forneci feedback estruturado e me comuniquei com equipes para refinar modelos de IA e melhorar a qualidade das respostas.',
    },
    'exp.hapvida.title': { en: 'Support Analyst', pt: 'Analista de Suporte' },
    'exp.hapvida.desc': {
        en: 'Delivered remote and on-site IT support ensuring high employee satisfaction and productivity. Managed IT assets strategically, reducing downtime. Created reports and indicators that improved decision-making across departments. Developed and delivered IT training programs.',
        pt: 'Realizei suporte de TI remoto e presencial garantindo alta satisfação e produtividade dos colaboradores. Gerenciei ativos de TI estrategicamente, reduzindo tempo de inatividade. Criei relatórios e indicadores que melhoraram a tomada de decisão entre departamentos.',
    },

    // Education
    'edu.degree': { en: 'Systems Analysis and Development', pt: 'Análise e Desenvolvimento de Sistemas' },
    'edu.h1': { en: 'Built RESTful APIs using Java with CRUD operations and data validation', pt: 'Construí APIs RESTful em Java com operações CRUD e validação de dados' },
    'edu.h2': { en: 'Developed full-stack web applications in JavaScript and PHP (MVC architecture)', pt: 'Desenvolvi aplicações web full-stack em JavaScript e PHP (arquitetura MVC)' },
    'edu.h3': { en: 'Designed and tested data workflows improving system consistency', pt: 'Projetei e testei fluxos de dados melhorando a consistência do sistema' },
    'edu.h4': { en: 'Authored two technical articles published through the institution', pt: 'Publiquei dois artigos técnicos pela instituição' },

    // Certifications
    'cert.toeic': { en: '850pts — B2/C1 English Proficiency', pt: '850pts — Proficiência em Inglês B2/C1' },
    'cert.etf': { en: 'Technical Certification', pt: 'Certificação Técnica' },

    // Contact
    'contact.title': { en: 'Get in Touch', pt: 'Entre em Contato' },
    'contact.subtitle': {
        en: "Have a project in mind or just want to say hi? I'd love to hear from you.",
        pt: 'Tem um projeto em mente ou quer bater um papo? Adoraria ouvir de você.',
    },
    'contact.name': { en: 'Name', pt: 'Nome' },
    'contact.name.placeholder': { en: 'Your name', pt: 'Seu nome' },
    'contact.name.error': { en: 'Name is required', pt: 'Nome é obrigatório' },
    'contact.email': { en: 'Email', pt: 'Email' },
    'contact.email.error': { en: 'Email is required', pt: 'Email é obrigatório' },
    'contact.email.invalid': { en: 'Please enter a valid email', pt: 'Digite um email válido' },
    'contact.message': { en: 'Message', pt: 'Mensagem' },
    'contact.message.placeholder': { en: 'Tell me about your project or just say hello...', pt: 'Conte sobre seu projeto ou apenas diga olá...' },
    'contact.message.error': { en: 'Message is required', pt: 'Mensagem é obrigatória' },
    'contact.message.min': { en: 'Message must be at least 10 characters', pt: 'Mensagem deve ter pelo menos 10 caracteres' },
    'contact.send': { en: 'Send Message', pt: 'Enviar Mensagem' },
    'contact.sent': { en: 'Message Sent!', pt: 'Mensagem Enviada!' },
    'contact.card.title': { en: "Let's build something great", pt: 'Vamos construir algo incrível' },
    'contact.card.text': {
        en: "Whether it's a SaaS product, an automation workflow, or a technical consultation — I'm always open to interesting conversations and new challenges.",
        pt: 'Seja um produto SaaS, um workflow de automação ou uma consultoria técnica — estou sempre aberto a conversas interessantes e novos desafios.',
    },

    // Footer
    'footer.rights': { en: 'All rights reserved.', pt: 'Todos os direitos reservados.' },

    // Skills category names
    'skill.cat.lang': { en: 'Languages & Core', pt: 'Linguagens & Core' },
    'skill.cat.frameworks': { en: 'Frameworks & Libraries', pt: 'Frameworks & Bibliotecas' },
    'skill.cat.cloud': { en: 'Cloud & Infrastructure', pt: 'Cloud & Infraestrutura' },
    'skill.cat.tools': { en: 'Tools & Troubleshooting', pt: 'Ferramentas & Troubleshooting' },
    'skill.cat.ai': { en: 'AI & Automation', pt: 'IA & Automação' },
} as const;

export type TranslationKey = keyof typeof dict;

interface I18nContext {
    lang: Lang;
    toggle: () => void;
    t: (key: TranslationKey) => string;
}

const Ctx = createContext<I18nContext>({
    lang: 'en',
    toggle: () => { },
    t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
    const [lang, setLang] = useState<Lang>('en');

    const toggle = () => setLang((l) => (l === 'en' ? 'pt' : 'en'));

    const t = (key: TranslationKey): string => dict[key]?.[lang] ?? key;

    return <Ctx.Provider value={{ lang, toggle, t }}>{children}</Ctx.Provider>;
}

export function useI18n() {
    return useContext(Ctx);
}
