import { ArrowUpRight, ArrowDown, ArrowUp, Github, Linkedin, Mail, Plus } from 'lucide-react'
import { certifications, projects, socialLinks } from '@/lib/data'
import Processor from './processor'

const cv='/cv/CV - ACY KLYNE B. AGUILAR_.pdf'
const email='aguilaracyklyne64@gmail.com'
const experience=[
 ['Gur Lavi Corp / Telavi','AI Engineer','I helped build an ERPNext platform for managing customers and revenue. I designed how orders and fulfillment updates move between ERPNext and NetSuite, and mapped checkout through activation for an AI agent service.'],
 ['Lazada / Agile 360 Degree','Data Analyst','I used SQL and Python to reconcile millions of shipment records against invoices. I automated finance reports and investigated disputed charges with logistics partners.'],
 ['The Techsmith','Founder','I help small businesses plan and launch websites. I also assemble PCs, configure networks, and support the hardware and software my clients use every day.']
]
export default function Home(){
 const smart=projects[0]
 return <div className="shell" id="top">
 <header><a href="#top" className="brand" aria-label="Acy Klyne home"><svg width="34" height="30" viewBox="-56 -48 112 94"><path fill="currentColor" d="M-55 43L-14-47H9L-31 43ZM-15 43L17-27L53 43H27L17 20L7 43Z"/></svg>Acy Klyne</a>
 <nav><a href="#projects">Work</a><a href="#experience">Experience</a><a href="#credentials">Credentials</a></nav>
 <a className="outline" href="#contact">Contact <ArrowUpRight/></a></header>
 <main>
 <section className="hero">
 <div><div className="eyebrow"><i/>AI Engineer <b>/</b> Philippines</div>
 <h1>Acy Klyne<br/>Aguilar<span>.</span></h1>
 <p>I build AI tools and connect business systems, from forecasting sales to keeping orders in sync.</p>
 <div className="actions"><a className="primary" href="#projects">View work <ArrowDown/></a><a href={cv} target="_blank" rel="noopener">View CV <ArrowUpRight/></a></div></div>
 <Processor/>
 </section>
 <section id="projects"><div className="heading"><h2>Selected Work</h2><a href={socialLinks[0].url}>GitHub <ArrowUpRight/></a></div>
 <article className="feature">
 <a className="screen" href={smart.link} aria-label="Open SMart Sales Forecasting"><img src={smart.image} alt="SMart dashboard with actual and forecast sales" width="1896" height="1078"/></a>
 <div className="summary"><small>01 / Sales Forecasting</small><h3>SMart</h3><p>How much stock will you need next quarter? Explore sample sales or import a CSV to forecast demand by product for three or six months. The model runs in your browser.</p>
 <div className="tags">{smart.tags.map(t=><span key={t}>{t}</span>)}</div>
 <div className="actions"><a className="primary" href={smart.link}>Launch app <ArrowUpRight/></a><a href="https://github.com/acyklyne/Smart_Sales_Forecasting_System/tree/redesign/smart-forecast">Source <Github/></a></div></div></article>
 <div className="gallery">{projects.slice(1).map((p,i)=><a key={p.title} className="project" href={p.link.replace(/\.git$/,'')}><div className="shot"><img loading="lazy" src={p.image} alt=""/></div><div><small>0{i+2} / {p.tags.slice(0,2).join(' · ')}</small><h3>{p.title}</h3><p>{['A reservation system for scheduling campus lab sessions.','Identify medicinal plants from a live camera feed using YOLOv8.','Browse cake designs by occasion and choose a style for your order.','An interactive story where each choice changes what happens next.'][i]}</p></div><ArrowUpRight/></a>)}</div>
 </section>
 <section id="experience" className="split"><div><h2>Experience</h2><img className="portrait" loading="lazy" src="/Photo.png" alt="Acy Klyne Aguilar"/></div><div>{experience.map(([org,role,body])=><article className="role" key={org}><small>{org}</small><h3>{role}</h3><p>{body}</p></article>)}</div></section>
 <section id="credentials" className="split"><h2>Credentials</h2><div>{Array.from(new Set(certifications.map(c=>c.issuer))).map(issuer=><details key={issuer}><summary>{issuer}<Plus/></summary>{certifications.filter(c=>c.issuer===issuer).map(c=><a key={c.pdf} href={c.pdf} target="_blank" rel="noopener">{c.title}<ArrowUpRight/></a>)}</details>)}</div></section>
 <section id="contact"><small>Contact / Cabuyao, Laguna</small><h2>Get in touch<span>.</span></h2><div className="actions"><a href={'mailto:'+email}><Mail/>{email}</a><a href={socialLinks[1].url}><Linkedin/>LinkedIn</a><a href={socialLinks[0].url}><Github/>GitHub</a></div></section>
 </main><footer>© {new Date().getFullYear()} Acy Klyne B. Aguilar<a href="#top">Back to top <ArrowUp/></a></footer></div>
}