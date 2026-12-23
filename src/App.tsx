import { useEffect, useState, FormEvent, ReactNode } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Download, ExternalLink, Mail, MapPin, Menu, X, Sun, Moon, ArrowLeft } from 'lucide-react'
import { PROFILE, SERVICES, LINKS, NAV, TITLES, SKILLS, EXP, PROJECTS, EDU, CERTS, Project } from './data'

const RESUME = PROFILE.resume
const EMAIL = PROFILE.email
const EJS = PROFILE.emailjs
const Ext = ({ href, children }: { href: string; children: ReactNode }) => <a href={href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-cy hover:underline">{children}<ExternalLink size={14} aria-hidden /></a>
const Btn = ({ href, primary, children, ...r }: { href?: string; primary?: boolean; children: ReactNode;[k: string]: any }) => { const c = `inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium transition ${primary ? 'bg-ac text-white hover:bg-violet-500' : 'border border-bd hover:border-ac'}`; return href ? <a href={href} className={c} {...r}>{children}</a> : <button className={c} {...r}>{children}</button> }
const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => <div className={`rounded-xl border border-bd bg-card p-5 ${className}`}>{children}</div>
const Tag = ({ children }: { children: ReactNode }) => <span className="rounded-md border border-bd bg-bg2 px-2 py-0.5 font-mono text-xs text-mu">{children}</span>
const Section = ({ id, title, sub, children }: { id: string; title: string; sub?: string; children: ReactNode }) =>
  <section id={id} className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20"><motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .4 }}>
    <h2 className="text-3xl font-bold md:text-4xl">{title}</h2>{sub && <p className="mt-2 max-w-2xl text-mu">{sub}</p>}<div className="mt-10">{children}</div></motion.div></section>

function Header({ active, dark, toggle }: { active: string; dark: boolean; toggle: () => void }) {
  const [open, setOpen] = useState(false)
  const go = (n: string) => { setOpen(false); if (location.hash.startsWith('#/')) { history.replaceState(null, '', location.pathname + location.search + '#' + n.toLowerCase()); location.reload() } else document.getElementById(n.toLowerCase())?.scrollIntoView() }
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-bd bg-bg/80 backdrop-blur"><nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
    <button onClick={() => go('Home')} className="font-head text-lg font-bold tracking-wide">JANISHA<span className="text-ac">.S</span></button>
    <ul className="hidden items-center gap-6 lg:flex">{NAV.map(n => <li key={n}><button onClick={() => go(n)} aria-current={active === n.toLowerCase() ? 'true' : undefined} className={`text-sm transition ${active === n.toLowerCase() ? 'text-cy' : 'text-mu hover:text-tx'}`}>{n}</button></li>)}</ul>
    <div className="flex items-center gap-2"><button aria-label="Toggle theme" onClick={toggle} className="rounded-lg border border-bd p-2">{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
      <a href={RESUME} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-lg bg-ac px-4 py-2 text-sm font-medium text-white sm:inline-flex"><Download size={14} />Download Resume</a>
      <button className="rounded-lg border border-bd p-2 lg:hidden" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={16} /> : <Menu size={16} />}</button></div></nav>
    {open && <ul className="border-t border-bd bg-bg2 px-5 py-3 lg:hidden">{NAV.map(n => <li key={n}><button onClick={() => go(n)} className="w-full py-2.5 text-left text-sm">{n}</button></li>)}<li className="py-2"><a href={RESUME} target="_blank" rel="noopener noreferrer" className="text-cy">Download Resume</a></li></ul>}</header>
}

function Hero() {
  const [i, setI] = useState(0); useEffect(() => { const t = setInterval(() => setI(x => (x + 1) % TITLES.length), 2400); return () => clearInterval(t) }, [])
  return <section id="home" className="relative flex min-h-screen items-center overflow-hidden pt-16"><div className="grid-bg absolute inset-0" aria-hidden /><div className="absolute -top-32 right-0 h-96 w-96 rounded-full bg-ac/20 blur-3xl" aria-hidden />
    <div className="relative mx-auto grid max-w-6xl gap-12 px-5 py-16 lg:grid-cols-[1.3fr_1fr] lg:items-center"><div>
      <p className="font-mono text-sm text-cy">HELLO, I'M</p><h1 className="mt-2 text-5xl font-bold md:text-7xl">Janisha S.</h1>
      <div className="mt-3 h-9 text-xl text-ac md:text-2xl" aria-live="polite"><AnimatePresence mode="wait"><motion.p key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .25 }}>{TITLES[i]}</motion.p></AnimatePresence></div>
      <p className="mt-5 max-w-xl text-xl">Data Science & Python Developer</p>
      <p className="mt-3 max-w-xl text-mu">I build practical data-driven solutions using Python, SQL, Machine Learning and Business Intelligence tools. From cleaning and analysing raw datasets to developing predictive models, interactive dashboards and Python applications, I help transform complex data into meaningful business insights.</p>
      <div className="mt-8 flex flex-wrap items-center gap-3"><Btn primary onClick={() => document.getElementById('contact')?.scrollIntoView()}>Hire Me for Freelance Projects</Btn><Btn onClick={() => document.getElementById('projects')?.scrollIntoView()}>Explore My Projects</Btn><Btn href={RESUME} target="_blank" rel="noopener noreferrer"><Download size={14} />Download Resume</Btn><Ext href={LINKS.github}>View GitHub</Ext><Ext href={LINKS.linkedin}>Connect with me on LinkedIn</Ext></div>
      <div className="mt-8 flex flex-wrap gap-5 text-sm text-mu"><span className="inline-flex items-center gap-1.5"><MapPin size={14} />Chennai, India</span><span className="inline-flex items-center gap-2"><span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />Available for freelance projects</span></div></div>
      <Card className="font-mono text-xs leading-6 text-mu"><p className="text-cy">// janisha.py</p><p><span className="text-ac">class</span> Engineer:</p><p className="pl-4">education = "M.Sc. Applied Data Science"</p><p className="pl-4">focus = ["ML", "Data Science", "AI Engineering"]</p><p className="pl-4">stack = ["Python", "SQL", "Scikit-learn", "FastAPI", "React"]</p><p className="pl-4">status = "open to internships & fresher roles"</p></Card></div></section>
}

function Recruiter() { return <div className="mx-auto max-w-6xl px-5"><Card className="flex flex-wrap items-center justify-between gap-4"><p className="font-head text-lg">Interested in working together? Let's connect.</p><div className="flex flex-wrap gap-3 text-sm"><Ext href={LINKS.github}>GitHub</Ext><Ext href={LINKS.linkedin}>LinkedIn</Ext><a className="text-cy hover:underline" href={RESUME} target="_blank" rel="noopener noreferrer">Resume</a><button className="text-cy hover:underline" onClick={() => document.getElementById('contact')?.scrollIntoView()}>Contact</button></div></Card></div> }

function About() {
  return <Section id="about" title="Beyond the Data."><div className="grid gap-8 lg:grid-cols-[1.4fr_1fr]"><div className="space-y-4 text-mu"><p>I am an Applied Data Science postgraduate student with practical experience in Python programming, data analysis, machine learning and application development.</p><p>Through academic projects, internships and independent development, I have worked on business-oriented problems such as customer churn prediction, operational optimization, stock market analysis, electricity consumption prediction and environmental data analysis.</p><p>I enjoy building end-to-end solutions that combine data processing, analytical modelling, visualization and application development.</p><p>I am interested in collaborating with businesses, startups and individuals who need support with data analysis, reporting, Python development and machine learning projects.</p><p><Ext href={LINKS.linkedin}>Connect with me on LinkedIn</Ext></p></div>
    <Card><dl className="space-y-4 text-sm">{[['Education', 'M.Sc. Applied Data Science, SRM Institute of Science and Technology'], ['Technical interests', 'Data analysis, Machine Learning, Python applications, Business Intelligence'], ['Professional interests', 'Solving business problems with data'], ['Location', 'Chennai, Tamil Nadu, India'], ['Availability', 'Available for freelance projects and professional opportunities']].map(([k, v]) => <div key={k}><dt className="font-mono text-xs text-cy">{k}</dt><dd className="mt-0.5">{v}</dd></div>)}</dl></Card></div></Section>
}

function Skills() {
  return <Section id="skills" title="Services & Technical Skills" sub="What I can help with, and the tools behind it. Skills are grouped as practised, currently learning, and planned."><h3 className="mb-3 font-mono text-xs text-cy">FREELANCE SERVICES</h3><div className="mb-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SERVICES.map(s => <Card key={s.t}><h3 className="font-semibold">{s.t}</h3><p className="mt-2 text-sm text-mu">{s.d}</p><div className="mt-3 flex flex-wrap gap-1.5">{s.x.map(t => <Tag key={t}>{t}</Tag>)}</div></Card>)}</div><p className="mb-10">Have a project in mind? Let's discuss how I can help. <button className="text-cy hover:underline" onClick={() => document.getElementById('contact')?.scrollIntoView()}>Request a quote →</button></p><h3 className="mb-3 font-mono text-xs text-cy">TECHNICAL SKILLS</h3><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{SKILLS.map(s => <Card key={s.group}><h3 className="font-semibold">{s.group}</h3>
    {[['Practically used', s.used], ['Currently learning', s.learning], ['Planned', s.planned]].map(([l, a]) => (a as string[] | undefined)?.length ? <div key={l as string} className="mt-3"><p className="mb-1.5 text-xs text-mu">{l as string}</p><div className="flex flex-wrap gap-1.5">{(a as string[]).map(t => <Tag key={t}>{t}</Tag>)}</div></div> : null)}</Card>)}</div></Section>
}

function Experience() { return <Section id="experience" title="Professional Experience"><ol className="relative space-y-8 border-l border-bd pl-6">{EXP.map(e => <li key={e.org} className="relative"><span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-ac ring-4 ring-bg" /><Card><div className="flex flex-wrap justify-between gap-2"><div><h3 className="text-lg font-semibold">{e.role}</h3><p className="text-cy">{e.org}</p></div><p className="font-mono text-xs text-mu">{e.when}</p></div><ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-mu">{e.pts.map(p => <li key={p}>{p}</li>)}</ul>{e.letter && <p className="mt-3 text-sm"><Ext href={e.letter}>View Internship Letter</Ext></p>}</Card></li>)}</ol></Section> }

const ProjectCard = ({ p }: { p: Project }) => <Card className="flex flex-col transition hover:border-ac"><div className="flex items-start justify-between gap-2"><h3 className="font-semibold">{p.title}</h3>{p.status && <span className="shrink-0 rounded-full bg-amber-400/15 px-2 py-0.5 text-xs text-amber-400">{p.status}</span>}</div><p className="mt-2 text-sm text-mu">{p.short}</p><div className="mt-3 flex flex-wrap gap-1.5">{p.tech.slice(0, 4).map(t => <Tag key={t}>{t}</Tag>)}</div><a href={`#/project/${p.id}`} className="mt-auto pt-4 text-sm text-cy hover:underline">View case study →</a></Card>
function Projects() { return <Section id="projects" title="Featured Projects" sub="Metrics are the results I measured on each project's own dataset."><h3 className="mb-3 font-mono text-xs text-cy">TOP THREE</h3><div className="grid gap-4 md:grid-cols-3">{PROJECTS.filter(p => p.top).map(p => <ProjectCard key={p.id} p={p} />)}</div><h3 className="mb-3 mt-10 font-mono text-xs text-cy">MORE PROJECTS</h3><div className="grid gap-4 md:grid-cols-3">{PROJECTS.filter(p => !p.top).map(p => <ProjectCard key={p.id} p={p} />)}</div></Section> }

function ProjectPage({ id }: { id: string }) {
  const p = PROJECTS.find(x => x.id === id); useEffect(() => window.scrollTo(0, 0), [id]); if (!p) return <NotFound />
  return <main className="mx-auto max-w-3xl px-5 pb-20 pt-28"><a href="#" onClick={e => { e.preventDefault(); history.replaceState(null, '', location.pathname + location.search + '#projects'); location.reload() }} className="inline-flex items-center gap-1.5 text-sm text-cy"><ArrowLeft size={14} />Back to projects</a>
    <h1 className="mt-4 text-3xl font-bold md:text-4xl">{p.title}</h1>{p.status && <p className="mt-2 text-amber-400">Status: {p.status}</p>}
    {[['Problem', p.problem], ['Solution', p.solution]].map(([h, t]) => <div key={h} className="mt-8"><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-mu">{t}</p></div>)}
    <h2 className="mt-8 text-xl font-semibold">Technologies</h2><div className="mt-2 flex flex-wrap gap-1.5">{p.tech.map(t => <Tag key={t}>{t}</Tag>)}</div>
    <h2 className="mt-8 text-xl font-semibold">Results</h2><ul className="mt-2 grid gap-3 sm:grid-cols-3">{p.results.map(r => <li key={r}><Card className="font-mono text-sm">{r}</Card></li>)}</ul>
    {p.built && <><h2 className="mt-8 text-xl font-semibold">Implemented / in development</h2><ul className="mt-2 list-disc pl-5 text-mu">{p.built.map(b => <li key={b}>{b}</li>)}</ul></>}{p.roadmap && <><h2 className="mt-6 text-xl font-semibold">Future roadmap</h2><ul className="mt-2 list-disc pl-5 text-mu">{p.roadmap.map(b => <li key={b}>{b}</li>)}</ul></>}{p.note && <p className="mt-6 rounded-lg border border-amber-400/40 bg-amber-400/10 p-3 text-sm">{p.note}</p>}
    <div className="mt-8 flex flex-wrap gap-4">{p.repo ? <Ext href={p.repo}>View Source Code</Ext> : <span className="text-sm text-mu">Source code: repository not yet public</span>}{p.demo && <Ext href={p.demo}>Live demo</Ext>}</div></main>
}

function Edu() {
  return <Section id="education" title="Education & Achievements"><div className="grid gap-4 md:grid-cols-2">{EDU.map(e => <Card key={e.deg}><h3 className="font-semibold">{e.deg}</h3><p className="text-cy">{e.org}</p><p className="mt-1 text-sm text-mu">{e.when} · {e.score}</p></Card>)}</div>
    <h3 className="mb-3 mt-10 font-mono text-xs text-cy">CERTIFICATIONS & ACHIEVEMENTS</h3><ul className="grid gap-3 md:grid-cols-3">{CERTS.map(c => <li key={c.t}><Card className="h-full text-sm"><p>{c.t}</p><p className="mt-1 text-xs text-mu">{c.o} · {c.y}</p><p className="mt-2"><Ext href={c.u}>View Certificate</Ext></p></Card></li>)}</ul>
    <h3 className="mb-3 mt-10 font-mono text-xs text-cy">TECHNICAL PROFILES</h3><div className="flex flex-wrap gap-6"><Ext href={LINKS.github}>GitHub</Ext><Ext href={LINKS.linkedin}>LinkedIn</Ext><Ext href={LINKS.leetcode}>LeetCode</Ext></div></Section>
}

function Contact() {
  const [st, setSt] = useState<'idle' | 'sending' | 'ok' | 'err'>('idle'); const [msg, setMsg] = useState('')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); const f = e.currentTarget; if (!f.checkValidity()) { f.reportValidity(); return }
    setSt('sending'); try { const fd = new FormData(f); const r = await fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: EJS.service, template_id: EJS.template, user_id: EJS.key, template_params: Object.fromEntries(fd.entries()) }) }); if (!r.ok) throw new Error(); setSt('ok'); setMsg('Message sent. Thank you!'); f.reset() } catch { setSt('err'); setMsg('Sending failed. Please try again or email directly.') }
  }
  const inp = "mt-1 w-full rounded-lg border border-bd bg-bg2 px-3 py-2 text-sm"
  return <Section id="contact" title="Have a Data or Python Project? Let's Work Together." sub="Whether you need help analysing business data, automating repetitive tasks, building dashboards or developing a machine learning solution, I am available to discuss your requirements."><div className="grid gap-8 md:grid-cols-[1fr_1.4fr]"><div className="space-y-3 text-sm">
    <a className="inline-flex items-center gap-2 text-cy" href={`mailto:${EMAIL}`}><Mail size={16} />{EMAIL}</a><div><a className="text-cy" href={`tel:${PROFILE.phoneTel}`}>{PROFILE.phone}</a></div><div><Ext href={LINKS.linkedin}>LinkedIn</Ext></div><div><Ext href={LINKS.github}>GitHub</Ext></div></div>
    <form onSubmit={submit} noValidate className="space-y-4">{[['name', 'Name', 'text'], ['email', 'Email', 'email'], ['subject', 'Subject', 'text']].map(([n, l, t]) => <label key={n} className="block text-sm">{l}<input name={n} type={t} required minLength={2} className={inp} /></label>)}
      <label className="block text-sm">Message<span className="block text-xs text-mu">Tell me about your project, the problem you want to solve and the expected outcome.</span><textarea name="message" required minLength={10} rows={5} className={inp} /></label>
      <Btn primary type="submit" disabled={st === 'sending'}>{st === 'sending' ? 'Sending…' : 'Discuss a Project'}</Btn><p role="status" className={`text-sm ${st === 'ok' ? 'text-emerald-400' : 'text-rose-400'}`}>{(st === 'ok' || st === 'err') && msg}</p></form></div></Section>
}

function NotFound() { return <main className="grid min-h-screen place-items-center px-5 text-center"><div><p className="font-mono text-cy">404</p><h1 className="mt-2 text-4xl font-bold">Page not found</h1><a href="#" className="mt-6 inline-block text-cy">← Back home</a></div></main> }

function Footer() { return <footer className="border-t border-bd px-5 py-10"><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 text-sm text-mu"><div><p className="font-head text-tx">Janisha S.</p><p>Aspiring AI Engineer | Data Science</p></div><div className="flex gap-5"><Ext href={LINKS.github}>GitHub</Ext><Ext href={LINKS.linkedin}>LinkedIn</Ext><Ext href={LINKS.leetcode}>LeetCode</Ext></div><p>© {new Date().getFullYear()} Janisha S.</p></div></footer> }

export default function App() {
  const [hash, setHash] = useState(location.hash); const [dark, setDark] = useState(() => { try { return localStorage.getItem('theme') !== 'light' } catch { return true } }); const [active, setActive] = useState('home')
  useEffect(() => { try { history.scrollRestoration = 'manual' } catch { }; const h = () => setHash(location.hash); addEventListener('hashchange', h); return () => removeEventListener('hashchange', h) }, [])
  useEffect(() => { document.documentElement.classList.toggle('light', !dark); try { localStorage.setItem('theme', dark ? 'dark' : 'light') } catch { } }, [dark])
  useEffect(() => { const id = location.hash.slice(1); if (id && !id.startsWith('/')) setTimeout(() => { document.getElementById(id)?.scrollIntoView(); history.replaceState(null, '', location.pathname + location.search) }, 150) }, [])
  useEffect(() => { const id = location.hash.slice(1); if (id && !id.startsWith('/')) setTimeout(() => document.getElementById(id)?.scrollIntoView(), 150) }, [])
  const route = hash.startsWith('#/') ? hash.slice(2).split('/') : []
  useEffect(() => { if (route.length) return; const o = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-40% 0px -55% 0px' }); NAV.forEach(n => { const el = document.getElementById(n.toLowerCase()); el && o.observe(el) }); return () => o.disconnect() }, [route.length])
  return <><Header active={active} dark={dark} toggle={() => setDark(!dark)} />{route[0] === 'project' && route[1] ? <ProjectPage id={route[1]} /> : route.length ? <NotFound /> : <main><Hero /><Recruiter /><About /><Skills /><Experience /><Projects /><Edu /><Contact /></main>}<Footer /></>
}
