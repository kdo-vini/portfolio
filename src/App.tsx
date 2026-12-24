import Experience from './Experience'
import Tide from './Tide'
import { FiMessageSquare, FiCreditCard, FiSearch, FiCheck } from 'react-icons/fi'
import { useEffect, useRef, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiMaximize2, FiX } from 'react-icons/fi'
import { FaGithub } from 'react-icons/fa'

const github = 'https://github.com/kdo-vini'
const email = 'kdo.vini@gmail.com'
const screens = [
  ['./pdv-desktop.webp', 'Frente de caixa', 'Checkout'],
  ['./mesas-mobile.webp', 'Mesas', 'Tables'],
  ['./relatorio-mobile.webp', 'Relatórios', 'Reports'],
]

function Showcase({ pt }: { pt: boolean }) {
  const [index, select] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  const label = pt ? 1 : 2
  const photo = <img key={index} src={screens[index][0]} alt={screens[index][label]} />
  return <div className="showcase">
    <img className="mascot" src="./zelinho.webp" alt=""/>
    <button className="preview" onClick={() => dialog.current?.showModal()}
      aria-label={pt ? 'Ampliar tela do ZeloPDV' : 'Enlarge ZeloPDV screenshot'}>
      {photo}<FiMaximize2 />
    </button>
    <div className="tabs">
      {screens.map((screen, i) => <button key={screen[0]} aria-pressed={index === i}
        onClick={() => select(i)}>{screen[label]}</button>)}
    </div>
    <dialog ref={dialog} aria-label={screens[index][label]} onClick={() => dialog.current?.close()}>
      {photo}
      <button aria-label={pt ? 'Fechar' : 'Close'}><FiX /></button>
    </dialog>
  </div>
}

function Portrait() {
  return <figure
    onPointerEnter={event => {
      if (event.pointerType === 'mouse') event.currentTarget.classList.add('tilt')
    }}
    onPointerLeave={event => event.currentTarget.classList.remove('tilt')}>
    <img src="./vini.jpg" alt="Vinicius Nascimento" />
    <svg className="burst" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0v100M0 50h100M15 15l70 70M15 85l70-70" />
    </svg>
    <svg className="loop" viewBox="0 0 152 95" aria-hidden="true">
      <path d="M4 84C60 93 99 18 66 26C29 35 68 93 141 8M111 15L143 6L139 38"/>
    </svg>
    <svg className="signature" viewBox="0 0 180 65" aria-hidden="true">
      <path d="M7 25Q25 -15 26 20L26 54Q40 20 65 4M50 32Q39 60 68 31L63 47Q95 9 83 36T110 26Q92 54 146 23M55 20l3-4M113 15l4-5M31 62Q85 49 171 43"/>
    </svg>
  </figure>
}

export default function App() {
  const [pt, setPt] = useState(() => localStorage.getItem('portfolio-language') !== 'en')
  const t = (br: string, en: string) => pt ? br : en
  useEffect(() => {
    document.documentElement.lang = pt ? 'pt-BR' : 'en'
    localStorage.setItem('portfolio-language', pt ? 'pt' : 'en')
  }, [pt])

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.classList.toggle('offscreen', !entry.isIntersecting)
      }
    }, { rootMargin: '320px 0px' })
    document.querySelectorAll('.hero, .showcase, .orbit').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return <>
    <header id="top">
      <a className="logo" href="#top" aria-label="Vinicius Nascimento">vn<span>.</span></a>
      <nav>
        <a href="#projects">{t('Projetos','Projects')}</a>
        <a href="#about">{t('Sobre','About')}</a>
        <a className="career-link" href="#experience">{t('Experiência','Experience')}</a>
        <a href="#contact">{t('Contato','Contact')}</a>
      </nav>
      <div className="tools">
        <button aria-pressed={pt} onClick={() => setPt(true)}>PT</button>
        <button aria-pressed={!pt} onClick={() => setPt(false)}>EN</button>
        <a href={github} aria-label="GitHub"><FaGithub/></a>
      </div>
    </header>
    <main>
      <section className="hero">
        <Tide/>
        <div className="intro">
          <div className="role"><i />{t('IA aplicada e desenvolvimento de produto','Applied AI & Product Development')}</div>
          <h1>Vinicius<br/><em>Nascimento<span>.</span></em></h1>
          <p>{t('Criei o ','I built ')}<a href="#zelo">ZeloPDV</a>{t(' para quem toca um restaurante. Na ',' for people who run restaurants. At ')}<a href="#fanvue">Fanvue</a>{t(', desenvolvi uma ferramenta de IA para investigar e resolver chamados mais rápido.',', I built an AI tool to help support teams investigate and resolve tickets faster.')}</p>
          <div className="actions">
            <a className="primary" href="#projects">{t('Ver projetos','View projects')} <FiArrowDown/></a>
            <a href="#contact">{t('Fale comigo','Get in touch')} <FiArrowUpRight/></a>
          </div>
        </div>
        <Portrait/>
      </section>
      <section id="projects">
        <h2>{t('Projetos em destaque','Featured work')}</h2>
        <article id="zelo">
          <div>
            <h3><img src="./zelo.png" alt=""/>ZeloPDV</h3>
            <p>{t('Cuido do produto de ponta a ponta, da escolha do que construir ao suporte para quem usa o caixa. O PDV vende offline e reúne pedidos do balcão, do cardápio digital e do WhatsApp.', 'I own product strategy, development and support. The point of sale works offline and brings together orders from the counter, the digital menu and WhatsApp.')}</p>
            <p>{t('“Quanto sobrou este mês?” Criei o Zelinho Gerente para responder a perguntas assim com os dados do caixa. O agente usa ferramentas para consultar o sistema, e o servidor valida as alterações antes de salvá-las.', '“How much did I make this month?” I built Zelinho Gerente to answer questions like this using sales data. The agent calls tools to query the system, and the server validates changes before saving them.')}</p>
            <a href="https://zelopdv.com.br">{t('Conhecer o ZeloPDV','Explore ZeloPDV')} <FiArrowUpRight/></a>
          </div>
          <Showcase pt={pt}/>
        </article>
        <article id="fanvue">
          <div>
            <h3>Fanvue</h3>
            <p>{t('Um criador quer saber por que o repasse ainda não chegou. Para responder, preciso reconstruir o caminho do pagamento e descobrir em que etapa ele parou.', 'A creator wants to know why a payout hasn’t arrived. To answer, I need to trace the payment and find out where it stopped.')}</p>
            <p>{t('Além de assumir casos complexos de pagamentos e repasses, desenvolvi uma aplicação com IA para a equipe de suporte. Ela facilita a investigação de vários casos em paralelo e reduziu o tempo de resolução.', 'Alongside handling escalated payments and payouts, I built an AI application for the support team. It made parallel investigations easier and reduced resolution time.')}</p>
            <a href="https://www.linkedin.com/in/itsvinigc/">{t('Experiência no LinkedIn','Experience on LinkedIn')} <FiArrowUpRight/></a>
          </div>
          <div className="orbit" aria-hidden="true">
            <div className="planet">✳</div>
            {[FiMessageSquare,FiCreditCard,FiSearch,FiCheck].map((Icon,i) =>
              <div key={i} className="track" style={{ rotate: i*45+'deg' }}><Icon/></div>)}
          </div>
        </article>
      </section>
      <section id="about">
        <h2>{t('Sobre mim','About me')}</h2>
        <p>{t('Sou o Vini, engenheiro de sistemas e fundador da Diagium. Trabalho há mais de quatro anos com SaaS, suporte e operações de TI. Investigar falhas em produção faz parte de como desenvolvo produtos. Quando a mesma dúvida volta ao suporte, procuro o que posso mudar na interface ou automatizar.', 'I’m Vini, a systems engineer and founder of Diagium. I’ve spent over four years working in SaaS, support and IT operations. Investigating production issues shapes how I build products. When the same question keeps coming back to support, I look for a change to the interface or a task I can automate.')}</p>
        <p>{t('Hoje, meu foco é construir agentes que consultam dados e usam ferramentas. Estudo busca vetorial e geração aumentada por recuperação (RAG). Para decisões como disparar um alerta de estoque, uso regras explícitas.', 'Today I focus on building agents that retrieve data and use tools. I’m exploring vector search and retrieval-augmented generation (RAG). For decisions like when to trigger a stock alert, I use explicit rules.')}</p>
        <p>{t('Outros projetos incluem o ','My other work includes ')}<a href={github+'/midasAI'}>Midas AI</a>{t(', assistente de finanças pessoais com IA, e o ',', an AI personal finance assistant, and ')}<a href={github+'/opendoors'}>OpenDoors</a>{t(', site com animações de rolagem.',', a website with scroll animations.')}</p>
      </section>
      <Experience pt={pt}/>
    </main>
    <footer id="contact">
      <h2>{t('Contato','Contact')}</h2>
      <a href={'mailto:'+email}>{email} <FiArrowUpRight/></a>
      <a href="https://www.linkedin.com/in/itsvinigc/">LinkedIn <FiArrowUpRight/></a>
      <a href={github}>GitHub <FiArrowUpRight/></a>
      <a href="#top" aria-label={t('Voltar ao topo','Back to top')}><FiArrowUp/></a>
    </footer>
  </>
}
