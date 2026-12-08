import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Shield, Terminal, Cpu, Lock, Globe, Server, Code2, Brain,
  Github, Linkedin, Youtube, Mail, Phone, MapPin, ExternalLink,
  ChevronRight, Menu, X, Send, Check, AlertCircle, Zap, Eye,
  HardDrive, Network, FileCheck, Award, GraduationCap, Briefcase,
  Layers, Activity, ShieldCheck, Database, Cloud, Bot, BarChart3,
  Play, Download, ArrowUpRight, Sparkles, Target, Users, Clock
} from 'lucide-react'

// Types
interface Project { id: number; title: string; description: string; category: string; tech_stack: string[]; github_url: string; demo_url?: string; featured: boolean; image_url?: string; likes?: number }
interface Skill { id: number; name: string; category: string; level: number; icon: string }

const skillCategories = [
  { id: 'secops', label: 'SecOps & Defesa', icon: Shield, color: '#06b6d4', bg: 'from-cyan-500/20 to-teal-500/20', border: 'border-cyan-500/30' },
  { id: 'grc', label: 'GRC & Compliance', icon: FileCheck, color: '#8b5cf6', bg: 'from-violet-500/20 to-purple-500/20', border: 'border-violet-500/30' },
  { id: 'cloud', label: 'Cloud & Infra', icon: Cloud, color: '#0ea5e9', bg: 'from-sky-500/20 to-blue-500/20', border: 'border-sky-500/30' },
  { id: 'automacao', label: 'Automação & IA', icon: Bot, color: '#10b981', bg: 'from-emerald-500/20 to-green-500/20', border: 'border-emerald-500/30' },
]

export default function App() {
  const [mobileMenu, setMobileMenu] = useState(false)
  const [activeSkillCat, setActiveSkillCat] = useState('secops')
  const [activeProjectCat, setActiveProjectCat] = useState('todos')
  const [projects, setProjects] = useState<Project[]>([])
  const [skills, setSkills] = useState<Skill[]>([])
  const [loading, setLoading] = useState(true)
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [contactStatus, setContactStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [contactError, setContactError] = useState('')
  const [typedText, setTypedText] = useState('')
  const [showToast, setShowToast] = useState('')
  const heroRef = useRef<HTMLDivElement>(null)

  const fullTyped = 'Analista de Cibersegurança | GRC | SecOps'

  useEffect(() => {
    let i = 0
    const t = setInterval(() => {
      if (i <= fullTyped.length) { setTypedText(fullTyped.slice(0, i)); i++ } else clearInterval(t)
    }, 40)
    return () => clearInterval(t)
  }, [])

  const fetchData = async () => {
    try {
      const [pRes, sRes] = await Promise.all([fetch('/api/projects'), fetch('/api/skills')])
      if (pRes.ok) setProjects(await pRes.json())
      if (sRes.ok) setSkills(await sRes.json())
    } catch (e) { console.error(e) } finally { setLoading(false) }
  }
  useEffect(() => { fetchData() }, [])

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!contactForm.name || !contactForm.email || !contactForm.message) { setContactError('Preencha nome, email e mensagem'); setContactStatus('error'); return }
    setContactStatus('sending')
    try {
      const res = await fetch('/api/contacts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(contactForm) })
      if (!res.ok) throw new Error('Erro ao enviar')
      setContactStatus('success'); setContactForm({ name: '', email: '', subject: '', message: '' }); setContactError('')
      setTimeout(() => setContactStatus('idle'), 4000)
    } catch { setContactStatus('error'); setContactError('Erro ao enviar. Tente novamente.') }
  }

  const likeProject = async (id: number) => {
    try {
      const res = await fetch('/api/projects', { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id }) })
      if (res.ok) { const updated = await res.json(); setProjects(prev => prev.map(p => p.id === id ? updated : p)); setShowToast('Curtido! Obrigado pelo feedback'); setTimeout(() => setShowToast(''), 2500) }
    } catch {}
  }

  const scrollTo = (id: string) => { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); setMobileMenu(false) }

  const filteredSkills = skills.filter(s => s.category === activeSkillCat)
  const filteredProjects = activeProjectCat === 'todos' ? projects : projects.filter(p => p.category === activeProjectCat)
  const projectCats = ['todos', ...Array.from(new Set(projects.map(p => p.category)))]

  return (
    <div className="min-h-screen bg-[#050a14] text-white selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden" style={{ fontFamily: "'Inter', 'Geist', system-ui, sans-serif" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');`}</style>

      {/* Grid background */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.04]" style={{ backgroundImage: `linear-gradient(rgba(6,182,214,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(6,182,214,0.5) 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      <div className="fixed inset-0 pointer-events-none bg-gradient-to-b from-transparent via-transparent to-[#050a14]" />
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1200px] h-[600px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="fixed top-[400px] right-0 w-[800px] h-[600px] bg-violet-500/8 blur-[120px] rounded-full pointer-events-none" />

      {/* Toast */}
      <AnimatePresence>
        {showToast && <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }} className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[100] bg-white text-black px-5 py-3 rounded-full text-sm font-medium shadow-2xl flex items-center gap-2">{showToast}</motion.div>}
      </AnimatePresence>

      {/* NAV */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-xl bg-[#050a14]/70 border-b border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 h-[64px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-600 flex items-center justify-center font-black text-sm tracking-tighter">DN</div>
            <div>
              <div className="font-bold text-[15px] leading-none tracking-tight">DAVID NONATO</div>
              <div className="text-[10px] tracking-[0.16em] text-white/50 font-medium">CYBERSECURITY • GRC</div>
            </div>
          </div>
          <div className="hidden lg:flex items-center gap-1">
            {[
              { l: 'Início', id: 'inicio' }, { l: 'Sobre', id: 'sobre' }, { l: 'Competências', id: 'competencias' },
              { l: 'VanguardSec', id: 'vanguard' }, { l: 'Experiência', id: 'experiencia' }, { l: 'Projetos', id: 'projetos' }, { l: 'Contato', id: 'contato' }
            ].map(item => (
              <button key={item.id} onClick={() => scrollTo(item.id)} className="px-3.5 py-2 text-[13px] font-medium text-white/70 hover:text-white hover:bg-white/[0.06] rounded-full transition-all">{item.l}</button>
            ))}
          </div>
          <div className="hidden lg:flex items-center gap-2">
            <a href="https://github.com/DavidNonato23" target="_blank" className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.14] flex items-center justify-center transition-colors"><Github size={16} /></a>
            <a href="https://linkedin.com/in/david-nonato49913032b" target="_blank" className="w-9 h-9 rounded-full bg-white/[0.08] hover:bg-white/[0.14] flex items-center justify-center transition-colors"><Linkedin size={16} /></a>
            <button onClick={() => scrollTo('contato')} className="ml-2 bg-white text-black px-5 py-2.5 rounded-full text-[13px] font-semibold hover:bg-white/90 transition-colors">Fale comigo</button>
          </div>
          <button onClick={() => setMobileMenu(!mobileMenu)} className="lg:hidden w-9 h-9 rounded-full bg-white/[0.08] flex items-center justify-center">{mobileMenu ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
        <AnimatePresence>
          {mobileMenu && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="lg:hidden border-t border-white/[0.06] bg-[#050a14]/95 backdrop-blur-xl overflow-hidden">
              <div className="px-6 py-6 flex flex-col gap-1">
                {['inicio', 'sobre', 'competencias', 'vanguard', 'experiencia', 'projetos', 'contato'].map(id => (
                  <button key={id} onClick={() => scrollTo(id)} className="text-left py-3 text-sm font-medium text-white/80 capitalize border-b border-white/[0.04] last:border-0">{id}</button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* HERO */}
      <section ref={heroRef} id="inicio" className="relative pt-[64px]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8">
          <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-8 lg:gap-6 pt-10 lg:pt-16 pb-10">
            {/* Left */}
            <div>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="inline-flex items-center gap-2 bg-white/[0.06] border border-white/[0.08] rounded-full px-3 py-1.5 mb-6">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-[11px] font-semibold tracking-widest text-white/80">DISPONÍVEL PARA NOVOS PROJETOS</span>
                <span className="hidden sm:inline text-[11px] text-white/40">• Salvador, BA</span>
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="text-[42px] sm:text-[52px] lg:text-[64px] font-black leading-[0.9] tracking-[-0.04em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                <span className="block text-white">DAVID</span>
                <span className="block bg-gradient-to-r from-cyan-400 via-teal-300 to-emerald-400 bg-clip-text text-transparent">NONATO</span>
              </motion.h1>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} className="mt-4 flex items-center gap-2 font-mono text-[13px]">
                <span className="text-emerald-400">❯</span>
                <span className="text-white/90">{typedText}</span>
                <span className="w-2 h-5 bg-cyan-400 animate-pulse inline-block" />
              </motion.div>

              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="mt-6 text-[15px] leading-6 text-white/60 max-w-[560px]">
                Transformo complexidade em <span className="text-white font-medium">segurança operacional</span>. Autor da plataforma <span className="text-cyan-300 font-medium">VanguardSec AI</span> — SecOps agentless com Threat Intelligence e automação SOAR para PMEs. Formação em Defesa Cibernética + certificação <span className="text-white font-medium">CGRCP</span>.
              </motion.p>

              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }} className="mt-8 flex flex-wrap gap-3">
                <button onClick={() => scrollTo('vanguard')} className="bg-white text-black px-6 py-3 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-white/90 transition-colors">Ver projeto principal <ArrowUpRight size={16} /></button>
                <button onClick={() => scrollTo('contato')} className="bg-white/[0.08] border border-white/15 text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/[0.12] transition-colors flex items-center gap-2"><Mail size={16} /> Entrar em contato</button>
                <a href="https://github.com/DavidNonato23/monitoramento-soc-ia" target="_blank" className="w-11 h-11 rounded-full bg-white/[0.08] border border-white/10 flex items-center justify-center hover:bg-white/[0.14] transition-colors"><Github size={18} /></a>
              </motion.div>

              {/* Mini stats */}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="mt-10 grid grid-cols-3 gap-4 max-w-[520px]">
                {[
                  { v: '90%', l: 'Redução tempo relatórios' },
                  { v: '2026', l: 'VanguardSec AI no ar' },
                  { v: 'CGRCP', l: 'Certificação GRC' },
                ].map(s => (
                  <div key={s.l} className="bg-white/[0.04] border border-white/[0.06] rounded-2xl px-4 py-4">
                    <div className="text-[22px] font-black tracking-tight text-white">{s.v}</div>
                    <div className="text-[11px] leading-3 text-white/50 mt-1">{s.l}</div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right — Profile Card + SOC Preview */}
            <div className="space-y-4">
              {/* Profile */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-gradient-to-br from-white/[0.08] to-white/[0.03] backdrop-blur-xl border border-white/[0.08] rounded-[24px] p-6 lg:p-7 overflow-hidden relative">
                <div className="absolute top-0 right-0 w-40 h-40 bg-cyan-500/10 blur-3xl rounded-full" />
                <div className="flex items-start justify-between relative">
                  <div className="flex gap-4">
                    <div className="w-[72px] h-[72px] rounded-2xl bg-gradient-to-br from-cyan-400 to-teal-600 flex items-center justify-center text-[28px] font-black tracking-tighter">DN</div>
                    <div>
                      <div className="font-bold text-[16px] leading-none">David Nonato</div>
                      <div className="text-[12px] text-white/60 mt-1">Defesa Cibernética • Estácio</div>
                      <div className="text-[11px] text-cyan-300 mt-1 font-medium">Conclusão 2027 • Salvador-BA</div>
                      <div className="flex gap-2 mt-3">
                        <a href="mailto:davidnonato2022@gmail.com" className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center hover:scale-105 transition-transform"><Mail size={12} /></a>
                        <a href="https://linkedin.com/in/david-nonato49913032b" target="_blank" className="w-7 h-7 rounded-full bg-[#0A66C2] flex items-center justify-center"><Linkedin size={12} /></a>
                        <a href="https://github.com/DavidNonato23" target="_blank" className="w-7 h-7 rounded-full bg-white text-black flex items-center justify-center"><Github size={12} /></a>
                        <a href="https://youtu.be/YMrGiugaOqo" target="_blank" className="w-7 h-7 rounded-full bg-red-600 flex items-center justify-center"><Youtube size={12} /></a>
                      </div>
                    </div>
                  </div>
                  <div className="hidden sm:flex flex-col items-end gap-2">
                    <div className="bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1.5"><span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />ONLINE</div>
                    <div className="text-[11px] text-white/40 font-mono">71 99736-4853</div>
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-3 gap-2">
                  {[
                    { k: 'SOC', v: 'Ativo', c: 'text-emerald-400' },
                    { k: 'SOAR', v: 'Automação', c: 'text-cyan-400' },
                    { k: 'GRC', v: 'Certificado', c: 'text-violet-400' },
                  ].map(b => (
                    <div key={b.k} className="bg-black/30 border border-white/10 rounded-xl px-3 py-2.5 text-center">
                      <div className="text-[10px] tracking-widest text-white/40 font-semibold">{b.k}</div>
                      <div className={`text-[12px] font-bold ${b.c}`}>{b.v}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {['Python', 'Azure', 'LGPD', 'ISO 27001', 'NIST CSF', 'Docker', 'PowerShell'].map(t => (
                    <span key={t} className="text-[10px] font-medium bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded-full text-white/70">{t}</span>
                  ))}
                </div>
              </motion.div>

              {/* SOC Mini Dashboard */}
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="bg-[#0a1628] border border-white/[0.08] rounded-[20px] overflow-hidden">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/[0.06] bg-white/[0.02]">
                  <div className="flex items-center gap-2 text-[11px] font-bold tracking-widest text-white/70"><Activity size={14} className="text-cyan-400" /> VANGUARDSEC — LIVE SOC</div>
                  <span className="text-[10px] font-mono bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full">● MONITORING</span>
                </div>
                <div className="p-4 space-y-3">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { l: 'Ameaças bloqueadas', v: '1,247', d: '+12% hoje', c: 'text-emerald-400' },
                      { l: 'Incidentes abertos', v: '03', d: '2 críticos', c: 'text-amber-400' },
                      { l: 'Compliance', v: '94%', d: 'LGPD/ISO', c: 'text-cyan-400' },
                    ].map(m => (
                      <div key={m.l} className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-3">
                        <div className="text-[10px] text-white/40 leading-none">{m.l}</div>
                        <div className={`text-[18px] font-black ${m.c}`}>{m.v}</div>
                        <div className="text-[10px] text-white/30">{m.d}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-black/40 rounded-xl p-3 font-mono text-[11px] leading-4 border border-white/5">
                    <div className="flex items-center gap-2 text-white/30 mb-2"><Terminal size={12} /> threat-feed.log</div>
                    <div className="space-y-1">
                      <div><span className="text-white/30">[14:32:07]</span> <span className="text-emerald-400">BLOCKED</span> <span className="text-white/70">185.220.101.42 → UFW deny</span></div>
                      <div><span className="text-white/30">[14:31:55]</span> <span className="text-cyan-400">INFO</span> <span className="text-white/70">IoC enriched via Ollama (local LLM)</span></div>
                      <div><span className="text-white/30">[14:31:12]</span> <span className="text-amber-400">ALERT</span> <span className="text-white/70">SSH brute-force → playbook SOAR triggered</span></div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1 bg-white/[0.06] border border-white/10 rounded-full px-3 py-2 flex items-center gap-2 text-[11px] text-white/60"><ShieldCheck size={14} className="text-emerald-400" /> Kill Switch pronto</div>
                    <button onClick={() => scrollTo('vanguard')} className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-full text-xs font-bold transition-colors">Explorar</button>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* LOGO STRIP / TRUST */}
      <section className="border-y border-white/[0.06] bg-white/[0.02] backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4 text-[11px] tracking-widest font-semibold text-white/30">
          <span>TECNOLOGIAS & CERTIFICAÇÕES</span>
          <div className="flex flex-wrap items-center gap-3">
            {['CGRCP', 'CISCO ND', 'AZURE', 'GOOGLE CLOUD', 'ISO 27001', 'LGPD', 'NIST CSF'].map(b => (
              <span key={b} className="bg-white/[0.06] border border-white/10 px-3 py-1.5 rounded-full text-white/60 text-[11px]">{b}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-8">
          <div>
            <div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-[0.14em] mb-3"><Sparkles size={14} /> SOBRE MIM</div>
            <h2 className="text-[32px] lg:text-[40px] font-black leading-[0.95] tracking-[-0.03em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Segurança que<br /><span className="text-white/40">gera resultado</span> —<br />não só relatórios.</h2>
            <p className="mt-5 text-[14.5px] leading-6 text-white/60">
              Profissional de TI com formação em <span className="text-white font-medium">Defesa Cibernética</span> e certificação <span className="text-white font-medium">CGRCP (Governança, Risco e Conformidade)</span>. Experiência prática em segurança defensiva, hardening, monitoramento e resposta automatizada a incidentes. Base sólida em infraestrutura e redes, com foco em levar SecOps profissional para pequenas empresas — sem orçamento de SOC dedicado.
            </p>
            <p className="mt-4 text-[14.5px] leading-6 text-white/60">
              Criei a <span className="text-cyan-300 font-semibold">VanguardSec AI</span> justamente para isso: arquitetura de baixo custo, IA local com Ollama, coleta agentless via SSH/WinRM e ChatOps no Telegram. No dia a dia, já automatizei processos que <span className="text-white font-medium">reduziram 90% do tempo de geração de relatórios</span> na SalvadorPAR.
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href="https://github.com/DavidNonato23" target="_blank" className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/90 transition-colors"><Github size={16} /> GitHub</a>
              <a href="https://linkedin.com/in/david-nonato49913032b" target="_blank" className="inline-flex items-center gap-2 bg-white/[0.08] border border-white/15 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/[0.12] transition-colors"><Linkedin size={16} /> LinkedIn</a>
              <a href="https://youtu.be/YMrGiugaOqo" target="_blank" className="inline-flex items-center gap-2 bg-white/[0.08] border border-white/15 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-white/[0.12] transition-colors"><Play size={16} /> Vídeo apresentação</a>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gradient-to-br from-white/[0.07] to-white/[0.02] border border-white/[0.08] rounded-[20px] p-6">
              <h3 className="font-bold text-sm flex items-center gap-2"><Target size={16} className="text-cyan-400" /> O que eu entrego</h3>
              <div className="mt-4 space-y-3">
                {[
                  { t: 'SecOps acessível', d: 'Plataforma completa sem custo de SOC dedicado — ideal para PMEs.' },
                  { t: 'Automação que economiza tempo', d: 'Relatórios, triagem e resposta com Python, Flask e SOAR.' },
                  { t: 'Conformidade prática', d: 'LGPD e ISO 27001 traduzidas em controles e playbooks acionáveis.' },
                ].map(item => (
                  <div key={item.t} className="flex gap-3">
                    <div className="mt-1 w-6 h-6 rounded-full bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center shrink-0"><Check size={12} className="text-emerald-400" /></div>
                    <div><div className="text-sm font-semibold text-white">{item.t}</div><div className="text-xs leading-4 text-white/50 mt-0.5">{item.d}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0a1628] border border-white/[0.08] rounded-2xl p-5">
                <div className="w-8 h-8 rounded-xl bg-cyan-500/15 flex items-center justify-center"><Briefcase size={16} className="text-cyan-400" /></div>
                <div className="mt-3 text-sm font-bold">SalvadorPAR</div>
                <div className="text-xs text-white/50">Suporte N2 & Automação</div>
                <div className="text-[11px] text-cyan-400 mt-1 font-medium">Nov 2025 — Atual</div>
              </div>
              <div className="bg-[#0a1628] border border-white/[0.08] rounded-2xl p-5">
                <div className="w-8 h-8 rounded-xl bg-violet-500/15 flex items-center justify-center"><Network size={16} className="text-violet-400" /></div>
                <div className="mt-3 text-sm font-bold">VIP Internet</div>
                <div className="text-xs text-white/50">Infra & Redes</div>
                <div className="text-[11px] text-violet-400 mt-1 font-medium">Mar 2024 — Nov 2025</div>
              </div>
            </div>
            <div className="bg-white text-black rounded-2xl p-5 flex items-center justify-between">
              <div><div className="text-xs font-bold tracking-widest text-black/50">CONTATO DIRETO</div><div className="text-sm font-semibold mt-1">davidnonato2022@gmail.com</div><div className="text-xs text-black/60">+55 (71) 99736-4853 • Salvador, BA</div></div>
              <a href="mailto:davidnonato2022@gmail.com" className="w-10 h-10 rounded-full bg-black text-white flex items-center justify-center hover:scale-105 transition-transform"><Send size={16} /></a>
            </div>
          </div>
        </div>
      </section>

      {/* COMPETÊNCIAS */}
      <section id="competencias" className="bg-white/[0.02] border-y border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-[0.14em] mb-3"><Layers size={14} /> COMPETÊNCIAS-CHAVE</div>
              <h2 className="text-[30px] lg:text-[36px] font-black tracking-[-0.03em] leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>O que eu sei fazer —<br /><span className="text-white/40">na prática</span></h2>
            </div>
            <p className="text-sm text-white/50 max-w-[420px]">Quatro pilares que sustentam meu trabalho. Clique para explorar ferramentas, níveis e casos de uso reais.</p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
            {skillCategories.map(cat => {
              const Icon = cat.icon
              const active = activeSkillCat === cat.id
              return (
                <button key={cat.id} onClick={() => setActiveSkillCat(cat.id)} className={`text-left rounded-2xl p-5 border transition-all ${active ? `bg-gradient-to-br ${cat.bg} ${cat.border} shadow-lg` : 'bg-white/[0.04] border-white/[0.06] hover:bg-white/[0.07]'}`}>
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${active ? 'bg-white text-black' : 'bg-white/[0.06] text-white/70'}`}><Icon size={18} /></div>
                  <div className="mt-3 text-[13px] font-bold leading-tight">{cat.label}</div>
                  <div className="text-[11px] text-white/50 mt-1">{skills.filter(s => s.category === cat.id).length} skills</div>
                </button>
              )
            })}
          </div>

          {loading ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="h-24 bg-white/[0.04] border border-white/[0.06] rounded-2xl animate-pulse" />)}</div>
          ) : filteredSkills.length === 0 ? (
            <div className="text-center py-10 text-white/40 text-sm">Nenhuma skill cadastrada nesta categoria ainda.</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredSkills.map(skill => (
                <motion.div key={skill.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="bg-[#0a1628] border border-white/[0.07] rounded-2xl p-5 hover:border-white/15 transition-colors group">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/10 flex items-center justify-center text-lg shrink-0">{skill.icon}</div>
                      <div><div className="text-sm font-semibold leading-tight">{skill.name}</div><div className="text-[11px] text-white/40 capitalize mt-0.5">{skill.category}</div></div>
                    </div>
                    <span className="text-[11px] font-bold bg-white text-black px-2 py-1 rounded-full">{skill.level}%</span>
                  </div>
                  <div className="mt-4 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: `${skill.level}%` }} transition={{ duration: 0.8, ease: 'easeOut' }} className="h-full rounded-full" style={{ background: skillCategories.find(c => c.id === skill.category)?.color || '#06b6d4' }} />
                  </div>
                  <div className="mt-2 flex items-center justify-between text-[11px] text-white/30"><span>Proficiência</span><span className="font-mono">{skill.level >= 85 ? 'Avançado' : skill.level >= 65 ? 'Intermediário-Avançado' : 'Intermediário'}</span></div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* VANGUARDSEC AI — HERO PROJECT */}
      <section id="vanguard" className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="bg-gradient-to-br from-[#0b1a2e] via-[#0a1628] to-[#0f1e3a] border border-white/[0.08] rounded-[28px] overflow-hidden relative">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/[0.06] via-transparent to-violet-500/[0.06]" />
          <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-cyan-500/10 blur-[80px] rounded-full" />
          <div className="relative grid lg:grid-cols-[1.15fr_0.85fr] gap-0">
            <div className="p-7 lg:p-10">
              <div className="inline-flex items-center gap-2 bg-cyan-500/15 border border-cyan-500/20 text-cyan-300 text-[11px] font-bold tracking-widest px-3 py-1.5 rounded-full"><Zap size={12} /> PROJETO AUTORAL • 2026 — ATUAL <span className="hidden sm:inline-flex items-center gap-1 ml-1 bg-white text-black px-2 py-0.5 rounded-full text-[10px]">● EM EVOLUÇÃO</span></div>
              <h2 className="mt-5 text-[30px] lg:text-[38px] font-black leading-[0.9] tracking-[-0.03em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>VanguardSec AI<br /><span className="bg-gradient-to-r from-cyan-400 to-teal-300 bg-clip-text text-transparent">Global Command SOC & SOAR</span></h2>
              <p className="mt-4 text-[14px] leading-6 text-white/60">Concebido para viabilizar <span className="text-white font-medium">SecOps profissional em pequenas empresas</span> sem orçamento para SOC dedicado. Arquitetura de baixo custo, agentless e em evolução contínua a partir de necessidades reais.</p>

              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  { icon: Shield, t: 'SecOps agentless', d: 'Threat Intel + monitoramento + resposta automatizada' },
                  { icon: Brain, t: 'IA local com Ollama', d: 'Análise de IoCs, compliance LGPD/ISO e playbooks SOAR' },
                  { icon: BarChart3, t: 'Dashboard Streamlit', d: 'Triagem, métricas em tempo real e Kill Switch UFW' },
                  { icon: Bot, t: 'ChatOps Telegram', d: 'Alertas, relatórios PDF com Plotly e coleta SSH/WinRM' },
                ].map(f => (
                  <div key={f.t} className="bg-white/[0.06] border border-white/10 rounded-2xl p-4">
                    <f.icon size={16} className="text-cyan-400" />
                    <div className="text-[13px] font-semibold mt-2">{f.t}</div>
                    <div className="text-[12px] leading-4 text-white/50 mt-1">{f.d}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {['Python', 'Streamlit', 'Ollama', 'Paramiko', 'PyWinRM', 'UFW', 'Plotly', 'Telegram', 'psutil'].map(t => (
                  <span key={t} className="text-[11px] font-medium bg-white text-black px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <a href="https://github.com/DavidNonato23/monitoramento-soc-ia" target="_blank" className="inline-flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full text-sm font-bold hover:bg-white/90 transition-colors"><Github size={16} /> Ver no GitHub <ExternalLink size={14} /></a>
                <button onClick={() => scrollTo('contato')} className="inline-flex items-center gap-2 bg-white/[0.08] border border-white/15 px-6 py-3 rounded-full text-sm font-semibold hover:bg-white/[0.12] transition-colors">Quero implementar <ChevronRight size={16} /></button>
              </div>
            </div>

            {/* Right — mock dashboard */}
            <div className="p-6 lg:p-8 lg:pl-0">
              <div className="bg-[#050a14] border border-white/10 rounded-[20px] overflow-hidden h-full">
                <div className="flex items-center justify-between px-5 py-3 border-b border-white/10 bg-white/[0.03]">
                  <div className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500" /><span className="w-3 h-3 rounded-full bg-amber-500" /><span className="w-3 h-3 rounded-full bg-emerald-500" /><span className="ml-3 text-[11px] font-mono text-white/50">vanguardsec — streamlit</span></div>
                  <span className="text-[10px] font-bold tracking-widest bg-emerald-500 text-white px-2.5 py-1 rounded-full">LIVE</span>
                </div>
                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { k: 'Hosts', v: '24', s: '18 online', c: 'text-emerald-400' },
                      { k: 'Alertas', v: '07', s: '3 críticos', c: 'text-amber-400' },
                      { k: 'Bloqueios', v: '156', s: 'UFW ativo', c: 'text-cyan-400' },
                    ].map(m => (
                      <div key={m.k} className="bg-white/[0.04] border border-white/10 rounded-xl p-3 text-center">
                        <div className="text-[10px] tracking-widest text-white/40 font-semibold">{m.k}</div>
                        <div className={`text-xl font-black ${m.c}`}>{m.v}</div>
                        <div className="text-[10px] text-white/30">{m.s}</div>
                      </div>
                    ))}
                  </div>
                  <div className="bg-white/[0.04] border border-white/10 rounded-xl p-4">
                    <div className="text-[11px] font-bold tracking-widest text-white/60 mb-3 flex items-center gap-2"><Eye size={12} /> TRIAGEM DE INCIDENTES</div>
                    <div className="space-y-2">
                      {[
                        { sev: 'CRÍTICO', title: 'Brute-force SSH — 203.0.113.42', time: 'há 2 min', color: 'bg-red-500' },
                        { sev: 'MÉDIO', title: 'IoC suspeito em DNS query', time: 'há 18 min', color: 'bg-amber-500' },
                        { sev: 'BAIXO', title: 'Compliance LGPD — pendência doc', time: 'há 1h', color: 'bg-sky-500' },
                      ].map(row => (
                        <div key={row.title} className="flex items-center gap-3 bg-black/30 rounded-xl px-3 py-2.5 border border-white/5">
                          <span className={`w-2 h-2 rounded-full ${row.color} shrink-0`} />
                          <div className="flex-1 min-w-0"><div className="text-xs font-medium truncate">{row.title}</div><div className="text-[10px] text-white/40">{row.sev} • {row.time}</div></div>
                          <span className="text-[10px] font-bold bg-white text-black px-2 py-1 rounded-full shrink-0">TRIAR</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-3 flex items-center justify-between"><div><div className="text-[11px] font-bold text-red-400">KILL SWITCH</div><div className="text-[11px] text-white/50">Bloqueio UFW imediato</div></div><div className="w-8 h-8 rounded-full bg-red-500 flex items-center justify-center"><Lock size={14} className="text-white" /></div></div>
                    <div className="bg-white/[0.04] border border-white/10 rounded-xl p-3"><div className="text-[11px] font-bold text-white/70">Compliance</div><div className="text-xs text-white/50 mt-1">LGPD 94% • ISO 27001 88%</div><div className="mt-2 h-1.5 bg-white/10 rounded-full overflow-hidden"><div className="h-full w-[94%] bg-emerald-500 rounded-full" /></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EXPERIÊNCIA */}
      <section id="experiencia" className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div><div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-[0.14em] mb-3"><Briefcase size={14} /> TRAJETÓRIA</div><h2 className="text-[30px] lg:text-[36px] font-black tracking-[-0.03em] leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Experiência &<br /><span className="text-white/40">impacto real</span></h2></div>
          <div className="hidden lg:flex items-center gap-2 text-xs text-white/40"><Clock size={14} /> 2024 — hoje</div>
        </div>

        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-6">
          <div className="space-y-4">
            {[
              {
                role: 'Auxiliar de Suporte Técnico — Foco N2 / Escalonamento',
                company: 'SalvadorPAR',
                period: 'Nov 2025 — Atual • Salvador, BA',
                color: 'from-cyan-500 to-teal-500',
                bullets: [
                  'Escalonamento N2 para diagnóstico e resolução em ambiente corporativo.',
                  'Aplicação web Python + Flask que automatizou relatórios de fiscalização — redução de 90% no tempo de emissão.',
                  'Tratamento e transformação de dados com Pandas e integração com templates DOCX/PDF.',
                  'Participação em projetos de inovação, testes e evolução de soluções internas.',
                ],
                tags: ['Python', 'Flask', 'Pandas', 'N2', 'Automação']
              },
              {
                role: 'Técnico de Redes — Infraestrutura',
                company: 'VIP Internet',
                period: 'Mar 2024 — Nov 2025',
                color: 'from-violet-500 to-purple-500',
                bullets: [
                  'Implementação e manutenção de redes; configuração e troubleshooting de DHCP, DNS e TCP/IP.',
                  'Diagnóstico e resolução de falhas críticas de conectividade.',
                ],
                tags: ['Redes', 'DHCP', 'DNS', 'TCP/IP', 'Troubleshooting']
              },
            ].map(exp => (
              <div key={exp.company} className="bg-[#0a1628] border border-white/[0.08] rounded-[20px] p-6 lg:p-7 relative overflow-hidden">
                <div className={`absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r ${exp.color}`} />
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div><div className="text-[13px] font-black tracking-tight">{exp.role}</div><div className="text-sm font-bold text-cyan-300 mt-1">{exp.company}</div><div className="text-xs text-white/40 mt-1">{exp.period}</div></div>
                  <span className="text-[11px] font-bold tracking-widest bg-white text-black px-3 py-1 rounded-full">{exp.company === 'SalvadorPAR' ? 'ATUAL' : 'CONCLUÍDO'}</span>
                </div>
                <ul className="mt-4 space-y-2">
                  {exp.bullets.map(b => <li key={b} className="flex gap-2 text-[13px] leading-5 text-white/60"><span className="text-cyan-400 mt-1">•</span><span>{b}</span></li>)}
                </ul>
                <div className="mt-4 flex flex-wrap gap-1.5">{exp.tags.map(t => <span key={t} className="text-[11px] bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded-full text-white/60">{t}</span>)}</div>
              </div>
            ))}
          </div>

          <div className="space-y-4">
            <div className="bg-white text-black rounded-[20px] p-6">
              <h3 className="font-black text-sm flex items-center gap-2"><Zap size={16} /> Destaque quantificado</h3>
              <div className="mt-4 grid grid-cols-3 gap-3 text-center">
                <div className="bg-black/[0.06] rounded-2xl p-4"><div className="text-2xl font-black">90%</div><div className="text-[11px] leading-3 text-black/60 mt-1">menos tempo em relatórios</div></div>
                <div className="bg-black/[0.06] rounded-2xl p-4"><div className="text-2xl font-black">N2</div><div className="text-[11px] leading-3 text-black/60 mt-1">nível de escalonamento</div></div>
                <div className="bg-black/[0.06] rounded-2xl p-4"><div className="text-2xl font-black">24+</div><div className="text-[11px] leading-3 text-black/60 mt-1">hosts no lab SecOps</div></div>
              </div>
              <p className="mt-4 text-xs leading-5 text-black/60">Automação com Flask + Pandas + templates DOCX/PDF eliminou trabalho manual repetitivo e virou referência interna de inovação na SalvadorPAR.</p>
            </div>

            <div className="bg-gradient-to-br from-violet-600 to-indigo-600 rounded-[20px] p-6 text-white relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 blur-2xl rounded-full" />
              <h3 className="font-bold text-sm relative">Outros projetos práticos</h3>
              <div className="mt-4 space-y-3 relative">
                {[
                  { t: 'Hardening Windows/Linux', d: 'Bastionamento e análise de vulnerabilidades em lab isolado' },
                  { t: 'Redes LAN & Monitoramento', d: 'Monitoramento em Python, Azure, IaC com PowerShell' },
                  { t: 'Provisionamento automatizado', d: 'PowerShell + IaC + documentação técnica versionada' },
                ].map(p => (
                  <div key={p.t} className="bg-white/15 backdrop-blur border border-white/15 rounded-xl p-3">
                    <div className="text-sm font-semibold">{p.t}</div><div className="text-xs text-white/80 mt-1">{p.d}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FORMAÇÃO */}
      <section className="bg-white/[0.02] border-y border-white/[0.06]">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div><div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-[0.14em] mb-3"><GraduationCap size={14} /> FORMAÇÃO & CERTIFICAÇÕES</div><h2 className="text-[28px] font-black tracking-[-0.03em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Base técnica sólida</h2></div>
            <div className="text-xs text-white/40">Atualizado em dez 2026</div>
          </div>

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-6">
            <div className="bg-white text-black rounded-[20px] p-6 lg:p-7">
              <div className="flex items-start justify-between gap-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-black text-white flex items-center justify-center shrink-0"><GraduationCap size={20} /></div>
                  <div><div className="font-black text-[15px] leading-tight">Bacharelado em Defesa Cibernética</div><div className="text-sm text-black/60">Estácio, Salvador — BA</div><div className="text-xs text-black/40 mt-1">Conclusão prevista: 2027</div></div>
                </div>
                <span className="hidden sm:inline-flex text-[11px] font-bold tracking-widest bg-black text-white px-3 py-1.5 rounded-full">EM CURSO</span>
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-3">
                {[
                  { n: 'CGRCP', d: 'Certified GRC Professional — Red Team Leaders', date: 'Nov 2026', highlight: true },
                  { n: 'Cisco ND', d: 'Network Defense — Cisco Networking Academy', date: 'Jun 2025', highlight: false },
                  { n: 'Cisco Intro', d: 'Introduction to Cybersecurity — Cisco', date: 'Mar 2025', highlight: false },
                  { n: 'Santander Bootcamp', d: 'Cibersegurança — Azure Avançado e DevOps', date: '2025', highlight: false },
                  { n: 'Google Cloud', d: 'Fundamentos de Computação em Nuvem', date: 'Nov 2026', highlight: false },
                ].map(c => (
                  <div key={c.n} className={`rounded-2xl p-4 border ${c.highlight ? 'bg-black text-white border-black' : 'bg-black/[0.04] border-black/10'}`}>
                    <div className={`text-xs font-black tracking-widest ${c.highlight ? 'text-cyan-300' : 'text-black/60'}`}>{c.n} {c.highlight && '★'}</div>
                    <div className={`text-[13px] font-semibold leading-tight mt-1 ${c.highlight ? 'text-white' : 'text-black'}`}>{c.d}</div>
                    <div className={`text-xs mt-1 ${c.highlight ? 'text-white/60' : 'text-black/40'}`}>{c.date}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <div className="bg-[#0a1628] border border-white/[0.08] rounded-[20px] p-6">
                <h3 className="font-bold text-sm flex items-center gap-2"><Award size={16} className="text-amber-400" /> Idiomas</h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3"><span className="text-sm font-medium">Português</span><span className="text-xs bg-white text-black px-2.5 py-1 rounded-full font-bold">NATIVO</span></div>
                  <div className="flex items-center justify-between bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3"><span className="text-sm font-medium">Inglês</span><span className="text-xs bg-white/[0.08] border border-white/15 px-2.5 py-1 rounded-full font-medium text-white/80">Intermediário — técnico</span></div>
                </div>
                <div className="mt-4 bg-white/[0.04] border border-white/10 rounded-xl p-3 text-xs leading-4 text-white/50">Leitura e escrita técnica em inglês para documentação, playbooks e threat intel.</div>
              </div>
              <div className="bg-gradient-to-br from-cyan-500 to-teal-600 rounded-[20px] p-6 text-black">
                <div className="text-xs font-bold tracking-widest text-black/60">PRÓXIMO PASSO</div>
                <div className="text-[15px] font-black leading-tight mt-2">Buscando oportunidades em SOC / GRC / SecOps</div>
                <div className="text-xs leading-4 text-black/70 mt-2">Aberto a posições híbridas/remotas em Salvador ou remoto nacional. Vamos conversar?</div>
                <button onClick={() => scrollTo('contato')} className="mt-4 bg-black text-white px-5 py-2.5 rounded-full text-sm font-semibold w-full hover:bg-black/90 transition-colors">Entrar em contato</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="max-w-[1280px] mx-auto px-6 lg:px-8 py-12 lg:py-16">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
          <div><div className="inline-flex items-center gap-2 text-cyan-400 text-[11px] font-bold tracking-[0.14em] mb-3"><Code2 size={14} /> PROJETOS</div><h2 className="text-[30px] font-black tracking-[-0.03em] leading-none" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Laboratório em<br /><span className="text-white/40">produção</span></h2></div>
          <div className="flex gap-1.5 flex-wrap">
            {projectCats.map(cat => (
              <button key={cat} onClick={() => setActiveProjectCat(cat)} className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-colors ${activeProjectCat === cat ? 'bg-white text-black' : 'bg-white/[0.06] border border-white/10 text-white/60 hover:bg-white/[0.10]'}`}>{cat}</button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">{[1, 2, 3].map(i => <div key={i} className="h-64 bg-white/[0.04] border border-white/[0.06] rounded-[20px] animate-pulse" />)}</div>
        ) : filteredProjects.length === 0 ? (
          <div className="text-center py-12 bg-white/[0.03] border border-white/[0.06] rounded-[20px] text-white/40 text-sm">Nenhum projeto nesta categoria.</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredProjects.map(p => (
              <motion.div key={p.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className={`rounded-[20px] border overflow-hidden flex flex-col ${p.featured ? 'bg-gradient-to-br from-[#0b1a2e] to-[#0a1628] border-cyan-500/20 lg:col-span-1' : 'bg-[#0a1628] border-white/[0.07]'}`}>
                {p.featured && <div className="bg-cyan-500 text-black text-[10px] font-bold tracking-widest px-4 py-1.5 flex items-center gap-2"><Sparkles size={12} /> DESTAQUE</div>}
                <div className="p-6 flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${p.featured ? 'bg-cyan-500 text-black' : 'bg-white/[0.06] text-white/70'}`}><HardDrive size={18} /></div>
                    <span className="text-[11px] font-medium bg-white/[0.06] border border-white/10 px-2.5 py-1 rounded-full text-white/60 capitalize">{p.category}</span>
                  </div>
                  <h3 className="mt-4 text-[15px] font-bold leading-tight">{p.title}</h3>
                  <p className="mt-2 text-[13px] leading-5 text-white/50 line-clamp-3">{p.description}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">{(p.tech_stack || []).slice(0, 4).map(t => <span key={t} className="text-[11px] bg-white/[0.06] border border-white/10 px-2 py-1 rounded-full text-white/60">{t}</span>)}{(p.tech_stack?.length || 0) > 4 && <span className="text-[11px] text-white/30">+{p.tech_stack.length - 4}</span>}</div>
                </div>
                <div className="px-6 pb-5 flex items-center gap-2">
                  {p.github_url && <a href={p.github_url} target="_blank" className="flex-1 bg-white text-black px-4 py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors"><Github size={14} /> GitHub</a>}
                  {p.demo_url && <a href={p.demo_url} target="_blank" className="w-10 h-10 rounded-full bg-white/[0.08] border border-white/15 flex items-center justify-center hover:bg-white/[0.12] transition-colors"><ExternalLink size={14} /></a>}
                  <button onClick={() => likeProject(p.id)} className="w-10 h-10 rounded-full bg-white/[0.06] border border-white/10 flex items-center justify-center hover:bg-white/[0.10] transition-colors group" title="Curtir">
                    <span className="text-xs group-hover:scale-110 transition-transform">♥</span>
                  </button>
                  {typeof p.likes === 'number' && p.likes > 0 && <span className="text-xs text-white/40 font-mono">{p.likes}</span>}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* CONTATO */}
      <section id="contato" className="max-w-[1280px] mx-auto px-6 lg:px-8 pb-12">
        <div className="grid lg:grid-cols-[0.9fr_1.1fr] gap-6">
          <div className="bg-white text-black rounded-[24px] p-7 lg:p-8">
            <div className="inline-flex items-center gap-2 bg-black text-white text-[11px] font-bold tracking-widest px-3 py-1.5 rounded-full"><Mail size={12} /> VAMOS CONVERSAR</div>
            <h2 className="mt-4 text-[28px] font-black leading-[0.95] tracking-[-0.03em]" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Pronto para<br />fortalecer sua<br />segurança?</h2>
            <p className="mt-4 text-sm leading-5 text-black/60">Respondo em até 24h. Se preferir, me chame direto nos canais abaixo — ou envie uma mensagem pelo formulário.</p>
            <div className="mt-6 space-y-3">
              <a href="mailto:davidnonato2022@gmail.com" className="flex items-center gap-3 bg-black text-white rounded-2xl px-4 py-3 hover:bg-black/90 transition-colors"><div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center"><Mail size={16} /></div><div><div className="text-xs font-bold tracking-widest text-white/60">EMAIL</div><div className="text-sm font-semibold">davidnonato2022@gmail.com</div></div></a>
              <a href="tel:+5571997364853" className="flex items-center gap-3 bg-black/[0.06] border border-black/10 rounded-2xl px-4 py-3"><div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center"><Phone size={16} /></div><div><div className="text-xs font-bold tracking-widest text-black/40">TELEFONE / WHATSAPP</div><div className="text-sm font-semibold">+55 (71) 99736-4853</div></div></a>
              <div className="flex items-center gap-3 bg-black/[0.06] border border-black/10 rounded-2xl px-4 py-3"><div className="w-9 h-9 rounded-xl bg-black text-white flex items-center justify-center"><MapPin size={16} /></div><div><div className="text-xs font-bold tracking-widest text-black/40">LOCALIZAÇÃO</div><div className="text-sm font-semibold">Salvador — BA • Remoto / Híbrido</div></div></div>
            </div>
            <div className="mt-6 flex gap-2">
              <a href="https://github.com/DavidNonato23" target="_blank" className="flex-1 bg-black text-white rounded-full py-3 text-sm font-semibold flex items-center justify-center gap-2 hover:bg-black/90 transition-colors"><Github size={16} /> GitHub</a>
              <a href="https://linkedin.com/in/david-nonato49913032b" target="_blank" className="flex-1 bg-[#0A66C2] text-white rounded-full py-3 text-sm font-semibold flex items-center justify-center gap-2"><Linkedin size={16} /> LinkedIn</a>
            </div>
            <div className="mt-6 flex items-center gap-2 text-xs text-black/40"><Users size={14} /> Resposta média: 4h • Disponível para freelas e CLT</div>
          </div>

          <div className="bg-[#0a1628] border border-white/[0.08] rounded-[24px] p-7 lg:p-8">
            <h3 className="font-bold text-[15px] flex items-center gap-2"><Send size={16} className="text-cyan-400" /> Envie uma mensagem</h3>
            <p className="text-xs text-white/40 mt-1">Seus dados ficam salvos com segurança. Retornarei por email.</p>
            <form onSubmit={handleContact} className="mt-6 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div><label className="text-[11px] font-bold tracking-widest text-white/60">NOME *</label><input value={contactForm.name} onChange={e => setContactForm({ ...contactForm, name: e.target.value })} placeholder="Seu nome" className="mt-1.5 w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.08] transition-colors" /></div>
                <div><label className="text-[11px] font-bold tracking-widest text-white/60">EMAIL *</label><input type="email" value={contactForm.email} onChange={e => setContactForm({ ...contactForm, email: e.target.value })} placeholder="seu@email.com" className="mt-1.5 w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.08] transition-colors" /></div>
              </div>
              <div><label className="text-[11px] font-bold tracking-widest text-white/60">ASSUNTO</label><input value={contactForm.subject} onChange={e => setContactForm({ ...contactForm, subject: e.target.value })} placeholder="Ex: Proposta de projeto SOC / Vaga GRC" className="mt-1.5 w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 transition-colors" /></div>
              <div><label className="text-[11px] font-bold tracking-widest text-white/60">MENSAGEM *</label><textarea value={contactForm.message} onChange={e => setContactForm({ ...contactForm, message: e.target.value })} placeholder="Conte sobre seu desafio, stack, prazo e orçamento..." rows={4} className="mt-1.5 w-full bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3 text-sm placeholder:text-white/30 focus:outline-none focus:border-cyan-500/50 focus:bg-white/[0.08] transition-colors resize-none" /></div>

              {contactStatus === 'error' && <div className="flex items-center gap-2 bg-red-500/10 border border-red-500/20 text-red-300 px-4 py-3 rounded-xl text-sm"><AlertCircle size={16} /> {contactError}</div>}
              {contactStatus === 'success' && <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 px-4 py-3 rounded-xl text-sm"><Check size={16} /> Mensagem enviada! Retornarei em breve.</div>}

              <button type="submit" disabled={contactStatus === 'sending'} className="w-full bg-white text-black py-3.5 rounded-full text-sm font-bold flex items-center justify-center gap-2 hover:bg-white/90 transition-colors disabled:opacity-60">
                {contactStatus === 'sending' ? <><span className="w-4 h-4 border-2 border-black/20 border-t-black rounded-full animate-spin" /> Enviando...</> : <><Send size={16} /> Enviar mensagem</>}
              </button>
              <div className="flex items-center gap-2 text-[11px] text-white/30 justify-center"><Lock size={12} /> Seus dados não são compartilhados • Resposta em até 24h</div>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/[0.06] bg-black/20">
        <div className="max-w-[1280px] mx-auto px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-teal-600 flex items-center justify-center font-black text-xs">DN</div>
              <div><div className="text-sm font-bold">David Nonato Pereira dos Santos de Jesus</div><div className="text-xs text-white/40">Analista de Cibersegurança • GRC • SecOps • Salvador, BA</div></div>
            </div>
            <div className="flex items-center gap-3 text-xs text-white/30">
              <span>© 2026 David Nonato</span><span className="hidden sm:inline">•</span><a href="https://github.com/DavidNonato23" target="_blank" className="hover:text-white/60 transition-colors flex items-center gap-1"><Github size={12} /> GitHub</a><a href="https://linkedin.com/in/david-nonato49913032b" target="_blank" className="hover:text-white/60 transition-colors flex items-center gap-1"><Linkedin size={12} /> LinkedIn</a><a href="https://youtu.be/YMrGiugaOqo" target="_blank" className="hover:text-white/60 transition-colors flex items-center gap-1"><Youtube size={12} /> YouTube</a>
            </div>
          </div>
          <div className="mt-6 pt-6 border-t border-white/[0.04] flex flex-wrap items-center justify-between gap-3 text-[11px] text-white/20">
            <span>Feito com foco em segurança, performance e clareza — como todo bom playbook SOAR.</span>
            <span className="flex items-center gap-1.5"><Shield size={12} /> VanguardSec AI • github.com/DavidNonato23/monitoramento-soc-ia</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
