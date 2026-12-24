import { FiPlus, FiArrowUpRight } from 'react-icons/fi'

// English entries follow the public LinkedIn Experience section.
const roles = [
  {
    company: 'Diagium',
    start: '2023-12',
    stack: 'SvelteKit • React • Supabase • PostgreSQL • TypeScript • Stripe • Git • APIs • LLMs • Dokploy',
    en: {
      title: 'Founder',
      context: 'Brazil · Remote',
      points: [
        'Built Zelo, a SaaS suite for food businesses in Brazil (POS, digital menu, WhatsApp ordering), owning product strategy, architecture, backend, deployment, customer support and roadmap end to end. Current focus: ZeloPDV, the point-of-sale product.',
        'Kept operations simple and debuggable by designing a modular SvelteKit monolith on PostgreSQL/Supabase with row-level security, deployed on a VPS with Dokploy, instead of microservices.',
        'Improved delivery pricing reliability in production by implementing geolocation-based pricing with caching and multi-provider fallback.',
        'Cut manual work for restaurant owners by shipping an in-app AI manager agent (function calling, server-validated writes) and rule-based alerts for cash closing and inventory.',
      ],
    },
    pt: {
      title: 'Fundador',
      context: 'Brasil · Remoto',
      points: [
        'Criei o Zelo, uma suíte SaaS para o setor de alimentação no Brasil com PDV, cardápio digital e pedidos pelo WhatsApp. Assumi a estratégia de produto, a arquitetura, o backend, a implantação, o suporte e o planejamento das entregas. Hoje, meu foco é o ZeloPDV, o ponto de venda.',
        'Para simplificar a operação e a investigação de falhas, projetei um monólito modular em SvelteKit com PostgreSQL/Supabase, segurança em nível de linha e implantação em VPS com Dokploy.',
        'Tornei o cálculo da taxa de entrega mais confiável em produção com geolocalização, cache e provedores alternativos em caso de falha.',
        'Reduzi o trabalho manual dos donos de restaurantes com um agente de IA integrado ao sistema, chamadas de funções, gravações validadas pelo servidor e alertas baseados em regras para fechamento de caixa e estoque.',
      ],
    },
  },
  {
    company: 'Fanvue',
    start: '2026-04',
    stack: 'Intercom • AI • Notion • Claude (Code, workflows) • Supabase • React • Vercel • Git',
    en: {
      title: 'Technical Support Executive',
      context: 'Contract · London · Remote',
      intro: 'Support agent on a high-volume creator-economy SaaS platform, and the escalation point for the payments and payouts vertical of support since Jun 2026.',
      points: [
        'Resolved complex payment, subscription, content and platform issues while consistently meeting SLA and quality targets, and was recognized as a monthly top performer on the support team.',
        'Covered payments and payouts as an escalation point, investigating payout cases and supporting teammates on escalated financial issues.',
        'Pinpointed root causes of business-critical incidents by analyzing platform behavior, internal tools and cross-functional workflows, enabling timely resolution.',
        'Reduced average ticket SLA and resolution time by designing and building an internal AI-powered support application that enabled faster investigations and better multitasking.',
        'Turned recurring customer pain points and product defects into product improvements, internal documentation and Help Center content.',
      ],
    },
    pt: {
      title: 'Executivo de suporte técnico',
      context: 'Contrato · Londres · Remoto',
      intro: 'Atuo no suporte de uma plataforma SaaS de alto volume para criadores de conteúdo. Desde junho de 2026, sou o ponto de escalonamento para pagamentos e repasses.',
      points: [
        'Resolvi problemas complexos de pagamentos, assinaturas, conteúdo e uso da plataforma. Cumpri consistentemente as metas de SLA e qualidade e fui reconhecido como destaque mensal da equipe.',
        'Investiguei repasses e ajudei colegas a resolver casos financeiros escalados.',
        'Identifiquei as causas de incidentes críticos analisando o comportamento da plataforma, ferramentas internas e fluxos entre equipes, o que agilizou a resolução.',
        'Reduzi o tempo médio de atendimento e resolução de chamados ao projetar e desenvolver uma aplicação interna com IA que agilizou as investigações e facilitou o trabalho em vários casos simultâneos.',
        'Transformei dificuldades recorrentes dos clientes e falhas do produto em melhorias, documentação interna e artigos para a central de ajuda.',
      ],
    },
  },
  {
    company: 'Hyland',
    start: '2025-03', end: '2026-02',
    en: {
      title: 'Cloud Support Analyst',
      context: 'Full-time · Remote',
      points: [
        'Owned end-to-end enterprise support cases, performing deep troubleshooting, root cause analysis, and resolution or escalation.',
        'End-to-end ownership of customer cases, ensuring timely resolution and a positive client experience',
        'Worked closely to Database, Network and Product teams to troubleshoot bugs and improve system reliability.',
        'Maintain regular communication with customers to provide updates on case progress or delays.',
        'Identify and escalate software defects for review by internal development teams.',
        'Contributed to internal documentation, enabling knowledge sharing and faster resolution times.',
        'Ensured compliance with cloud security and change control policies, safeguarding customer data and operations.',
        'Worked through different modules within OnBase, such as Workflow, Workview, DIP, COLD, Authentication, AppBuilder, File management, database, and more.',
      ],
    },
    pt: {
      title: 'Analista de suporte em nuvem',
      context: 'Tempo integral · Remoto',
      points: [
        'Conduzi casos de suporte corporativo do diagnóstico à resolução ou ao escalonamento, investigando as causas das falhas.',
        'Acompanhei os chamados até a conclusão, com foco nos prazos e na experiência do cliente.',
        'Trabalhei com as equipes de banco de dados, redes e produto para investigar falhas e aumentar a confiabilidade do sistema.',
        'Mantive os clientes informados sobre o andamento dos chamados e eventuais atrasos.',
        'Identifiquei defeitos de software e os encaminhei às equipes de desenvolvimento.',
        'Contribuí para a documentação interna, facilitando o compartilhamento de conhecimento e agilizando a resolução dos casos.',
        'Segui as políticas de segurança em nuvem e controle de mudanças para proteger os dados e as operações dos clientes.',
        'Trabalhei com os módulos Workflow, Workview, DIP, COLD, Authentication e AppBuilder do OnBase, além do gerenciamento de arquivos e bancos de dados.',
      ],
    },
  },
  {
    company: 'Hapvida NotreDame Intermedica',
    start: '2023-03', end: '2025-03',
    en: {
      title: 'IT Support Analyst',
      context: 'Full-time · Lins, Sao Paulo, Brazil · On-site',
      points: [
        'Delivered enterprise IT support for healthcare operations, maintaining business continuity across on-site and remote environments.',
        'Managed IT assets and workstation lifecycle, reducing operational downtime.',
        'Designed and delivered technical training programs that improved employee adoption of internal technologies.',
      ],
    },
    pt: {
      title: 'Analista de suporte de TI',
      context: 'Tempo integral · Lins, SP, Brasil · Presencial',
      points: [
        'Prestei suporte corporativo de TI em operações de saúde, mantendo a continuidade dos serviços em ambientes locais e remotos.',
        'Gerenciei ativos de TI e o ciclo de vida das estações de trabalho, reduzindo o tempo de indisponibilidade.',
        'Criei e ministrei treinamentos técnicos que ampliaram a adoção das tecnologias internas pelos funcionários.',
      ],
    },
  },
  {
    company: 'Outlier',
    start: '2024-08', end: '2024-11',
    en: {
      title: 'Generative AI Analyst',
      context: 'Freelance · Remote',
      intro: 'During this period, I participated in 4 bilingual projects (EN-PT) focused on the analysis and evaluation of generative artificial intelligence systems.',
      points: [
        'Critical evaluation of AI-generated responses, rating them based on criteria such as accuracy, relevance, and clarity.',
        'Comparison between different AI outputs to identify the best responses and contribute to model training.',
        'Providing detailed feedback to improve the quality and reliability of the systems.',
        'Effective communication with technical teams, contributing to the continuous refinement of the models.',
      ],
      result: 'I contributed to enhancing the performance of generative models, increasing the reliability and quality of responses in both English and Portuguese.',
    },
    pt: {
      title: 'Analista de IA generativa',
      context: 'Freelance · Remoto',
      intro: 'Participei de quatro projetos bilíngues em inglês e português voltados à análise e avaliação de sistemas de inteligência artificial generativa.',
      points: [
        'Avaliei criticamente as respostas geradas por IA com base em precisão, relevância e clareza.',
        'Comparei respostas para identificar as melhores e contribuir para o treinamento dos modelos.',
        'Forneci feedback detalhado para melhorar a qualidade e a confiabilidade dos sistemas.',
        'Mantive contato com as equipes técnicas para contribuir com o aprimoramento contínuo dos modelos.',
      ],
      result: 'Contribuí para melhorar o desempenho dos modelos generativos e a confiabilidade e qualidade das respostas em inglês e português.',
    },
  },
]

export default function Experience({ pt }: { pt: boolean }) {
  const format = new Intl.DateTimeFormat(pt ? 'pt-BR' : 'en-US', {
    month: 'short', year: 'numeric', timeZone: 'UTC',
  })
  const date = (value: string) => <time dateTime={value}>{format.format(new Date(value))}</time>
  return (
    <section id="experience">
      <h2>{pt ? 'Experiência' : 'Experience'}</h2>
      {roles.map((role, i) => {
        const job = pt ? role.pt : role.en
        return (
          <details className="job" key={role.company} open={i === 0}>
            <summary>
              <div className="period">
                {date(role.start)} – {role.end ? date(role.end) : pt ? 'Atual' : 'Present'}
              </div>
              <div className="position">
                <strong>{role.company}</strong>
                <div>{job.title}</div>
                <small>{job.context}</small>
              </div>
              <FiPlus aria-hidden="true"/>
            </summary>
            <div className="responsibilities">
              {job.intro && <p>{job.intro}</p>}
              <ul>{job.points.map(point => <li key={point}>{point}</li>)}</ul>
              {job.result && <p>{job.result}</p>}
              {role.stack && <p className="stack">{role.stack}</p>}
            </div>
          </details>
        )
      })}
      <a href="https://www.linkedin.com/in/itsvinigc/">
        {pt ? 'Ver perfil no LinkedIn' : 'View LinkedIn profile'} <FiArrowUpRight/>
      </a>
    </section>
  )
}
