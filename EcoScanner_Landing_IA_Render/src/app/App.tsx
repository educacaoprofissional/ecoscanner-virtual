import { motion } from "motion/react";
import { GlassCard } from "./components/GlassCard";
import { FeatureCard } from "./components/FeatureCard";
import { Recycle, Lock, Leaf, Users, ChevronDown, ArrowUpRight, Camera, Cpu, ScanLine, ArrowRight } from "lucide-react";

const FloatingOrb = ({
  className,
  delay = 0,
  duration = 8,
}: {
  className: string;
  delay?: number;
  duration?: number;
}) => (
  <motion.div
    className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    animate={{ y: [0, -30, 0], x: [0, 15, 0], scale: [1, 1.08, 1] }}
    transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
  />
);

export default function App() {
  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen relative overflow-hidden font-sans">
      {/* ── Background ────────────────────────────────────── */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-teal-900 via-sky-800 to-emerald-950">
        <img
          src="https://images.unsplash.com/photo-1781963749727-f12168518d43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxncmVlbiUyMGNpdHklMjBhZXJpYWwlMjBuYXR1cmUlMjBibHVlJTIwc2t5JTIwc3VzdGFpbmFiaWxpdHl8ZW58MXx8fHwxNzg1OTU5NjgyfDA&ixlib=rb-4.1.0&q=80&w=1920"
          alt="Paisagem verde com cidade ao fundo e céu azul"
          className="w-full h-full object-cover object-center scale-105"
        />
        {/* colour grading layers */}
        <div className="absolute inset-0 bg-gradient-to-b from-sky-400/30 via-teal-300/10 to-emerald-500/40" />
        <div className="absolute inset-0 bg-gradient-to-tr from-blue-600/20 via-transparent to-green-400/20" />
        {/* vignette */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_40%,_rgba(0,30,60,0.55)_100%)]" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(110deg, rgba(3,24,25,.88), rgba(5,45,42,.67) 55%, rgba(4,36,43,.52)), linear-gradient(0deg, rgba(3,24,25,.72), transparent 65%)" }} />
      </div>

      {/* ── Animated orbs ─────────────────────────────────── */}
      <div className="fixed inset-0 z-[1] pointer-events-none overflow-hidden">
        <FloatingOrb className="w-[600px] h-[600px] bg-sky-400/20 top-[-10%] left-[-8%]" delay={0} duration={10} />
        <FloatingOrb className="w-[500px] h-[500px] bg-emerald-400/20 top-[20%] right-[-12%]" delay={2} duration={12} />
        <FloatingOrb className="w-[400px] h-[400px] bg-teal-300/15 bottom-[5%] left-[20%]" delay={4} duration={9} />
        <FloatingOrb className="w-[300px] h-[300px] bg-blue-300/20 bottom-[30%] right-[10%]" delay={1} duration={11} />
      </div>

      {/* ── Navbar ────────────────────────────────────────── */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#062b2b]/85 backdrop-blur-xl border-b border-white/15">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex items-center gap-3"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/70 to-sky-400/70 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
              <Recycle className="w-5 h-5 text-white drop-shadow" />
            </div>
            <span className="text-white font-bold text-xl drop-shadow-lg tracking-wide">EcoScanner</span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-2 py-2 shadow-lg"
          >
            {(["sobre", "funcionalidades", "como-funciona"] as const).map((id, i) => (
              <button
                key={id}
                onClick={() => scrollToSection(id)}
                className="px-5 py-2 rounded-xl text-white/90 hover:text-white hover:bg-white/20 transition-all duration-200 font-medium text-sm"
              >
                {["Sobre", "Funcionalidades", "Como Funciona"][i]}
              </button>
            ))}
          </motion.div>
          <a href="./laboratorio/" className="inline-flex items-center gap-2 rounded-xl bg-emerald-300 px-3 sm:px-5 py-3 text-[#052e27] font-bold text-sm hover:bg-emerald-200 transition-colors focus-visible:outline-2 focus-visible:outline-white">Testar IA <ArrowUpRight className="w-4 h-4" aria-hidden="true" /></a>
        </div>
      </nav>

      {/* ── Content ───────────────────────────────────────── */}
      <div className="relative z-10">

        {/* Hero — nova apresentação, preservando a paisagem e a identidade dos alunos */}
        <section className="relative min-h-screen flex items-center px-5 sm:px-8 pt-28 pb-16">
          <div className="max-w-7xl mx-auto w-full">
            <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-12 lg:gap-16 items-center">
              <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.6}}>
                <div className="inline-flex items-center gap-2 bg-[#073c35]/90 border border-emerald-300/40 rounded-full px-4 py-2 mb-7 text-emerald-100 text-sm font-semibold tracking-wide">
                  <span className="w-2 h-2 rounded-full bg-emerald-300 shadow-[0_0_12px_#6ee7b7]"/> Projeto multidisciplinar • IA + IoT
                </div>
                <h1 className="font-black leading-none tracking-tight mb-6" style={{fontSize:"clamp(2.7rem, 8vw, 6.8rem)",color:"#ffffff",textShadow:"0 4px 28px rgba(0,0,0,.65)"}}>Eco<span style={{color:"#86efac"}}>Scanner</span></h1>
                <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight mb-4">Lixeiras inteligentes para um <span className="text-emerald-200">futuro sustentável.</span></h2>
                <p className="text-lg sm:text-xl leading-relaxed text-white/90 max-w-xl mb-8">Uma imagem, uma decisão inteligente. Conheça como a visão computacional identifica resíduos e direciona a abertura da lixeira correspondente.</p>
                <div className="flex flex-wrap gap-3 items-center">
                  <a href="./laboratorio/" className="inline-flex items-center justify-center gap-3 bg-emerald-300 hover:bg-emerald-200 text-[#052e27] font-black px-6 py-4 rounded-2xl shadow-[0_8px_32px_rgba(52,211,153,.25)] transition-colors focus-visible:outline-2 focus-visible:outline-white text-base sm:text-lg"><ScanLine className="w-6 h-6"/> Experimente a IA <ArrowRight className="w-5 h-5"/></a>
                  <button onClick={()=>scrollToSection("sobre")} className="rounded-2xl border border-white/40 bg-white/10 hover:bg-white/20 px-6 py-4 text-white font-semibold backdrop-blur-md transition-colors">Conheça o projeto</button>
                </div>
                <p className="mt-4 text-sm text-emerald-100/90">Use a câmera ou uma foto e veja as tampas virtuais se abrirem.</p>
              </motion.div>
              <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:.15}} className="rounded-[2rem] border border-white/25 bg-[#082f2e]/85 backdrop-blur-xl shadow-2xl p-5 sm:p-8">
                <div className="flex justify-between items-center gap-3 mb-6"><span className="text-xs text-emerald-200 tracking-widest font-semibold uppercase">Do resíduo à ação</span><span className="text-xs text-white/80 border border-white/20 rounded-full px-3 py-1">Protótipo virtual</span></div>
                <div className="relative w-28 h-28 mx-auto mb-5 rounded-full border border-emerald-300/50 bg-gradient-to-br from-emerald-300/25 to-sky-400/15 flex items-center justify-center shadow-[0_0_40px_rgba(52,211,153,.18)]"><Recycle className="w-14 h-14 text-emerald-200" aria-hidden="true"/></div>
                <div className="grid grid-cols-3 gap-2 text-center mb-6">
                  {[{name:"Papel",color:"#60a5fa"},{name:"Plástico",color:"#f87171"},{name:"Metal",color:"#facc15"}].map(b=><div key={b.name} className="rounded-xl bg-black/20 border border-white/15 p-3"><svg viewBox="0 0 80 76" className="w-full max-w-20 mx-auto" aria-hidden="true"><path d="M13 24 H67 L61 68 H19 Z" fill={b.color}/><rect x="8" y="17" width="64" height="9" rx="4" fill={b.color}/><path d="M29 12 H51" stroke={b.color} strokeWidth="5" strokeLinecap="round"/><text x="40" y="52" textAnchor="middle" fill="#102b2a" fontSize="22">♻</text></svg><span className="text-sm font-bold text-white">{b.name}</span></div>)}
                </div>
                <div className="border-t border-white/15 pt-5 grid grid-cols-3 gap-2 text-center text-xs sm:text-sm text-white/90">
                  <div><Camera className="w-6 h-6 mx-auto mb-2 text-emerald-200"/>Captura</div><div><Cpu className="w-6 h-6 mx-auto mb-2 text-emerald-200"/>Classificação IA</div><div><Recycle className="w-6 h-6 mx-auto mb-2 text-emerald-200"/>Automação</div>
                </div>
                <p className="text-xs text-white/70 text-center mt-5">Ilustração do fluxo. Experimente o modelo real no laboratório.</p>
              </motion.div>
            </div>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[{v:"03",l:"Categorias de resíduos"},{v:"Edge Impulse",l:"Modelo de visão computacional"},{v:"ESP32",l:"Proposta de automação física"}].map(x=><div key={x.v} className="rounded-2xl bg-[#062b2b]/75 border border-white/20 px-5 py-4"><p className="text-xl font-black text-emerald-200">{x.v}</p><p className="text-sm text-white/85 mt-1">{x.l}</p></div>)}
            </div>
            <button onClick={()=>scrollToSection("sobre")} className="mx-auto mt-8 flex items-center gap-2 text-white/90 hover:text-emerald-200 text-sm">Explore o projeto <ChevronDown className="w-5 h-5"/></button>
          </div>
        </section>

        {/* About */}
        <section id="sobre" className="scroll-mt-16 flex items-center justify-center px-6 py-20">
          <div className="max-w-6xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-emerald-300 font-semibold uppercase tracking-widest text-sm mb-3 drop-shadow">
                Sobre o Projeto
              </p>
              <h2 className="text-3xl sm:text-5xl font-black text-white drop-shadow-2xl leading-tight">
                Uma nova era no descarte{" "}
                <br className="hidden md:block" />
                <span className="text-sky-300">de resíduos</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-8">
              <GlassCard delay={0.2}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/60 to-sky-400/60 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                    <Recycle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">O Que é o EcoScanner?</h3>
                </div>
                <p className="text-white/90 text-lg leading-relaxed drop-shadow-md mb-4">
                  O EcoScanner é um sistema de lixeiras inteligentes que utiliza uma cabine fotográfica com ESP32-CAM e um modelo de visão computacional treinado no Edge Impulse.
                </p>
                <p className="text-white/90 text-lg leading-relaxed drop-shadow-md">
                  O modelo classifica papel, plástico e metal. Na proposta física, o ESP32 controla os servomotores; no laboratório virtual, a tampa correspondente é animada na tela.
                </p>
              </GlassCard>

              <GlassCard delay={0.4}>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-400/60 to-sky-400/60 backdrop-blur-sm border border-white/30 flex items-center justify-center">
                    <Leaf className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white drop-shadow-lg">Nossa Missão</h3>
                </div>
                <p className="text-white/90 text-lg leading-relaxed drop-shadow-md mb-4">
                  Transformar a gestão de resíduos através da tecnologia, promovendo uma
                  cultura de sustentabilidade e responsabilidade ambiental.
                </p>
                <p className="text-white/90 text-lg leading-relaxed drop-shadow-md">
                  Com o EcoScanner, cada pessoa se torna parte ativa da solução ambiental,
                  contribuindo para um planeta mais limpo e um futuro sustentável para as
                  próximas gerações.
                </p>
              </GlassCard>
            </div>

            {/* stat strip */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {[
                { value: "3", label: "classes de materiais" },
                { value: "IA", label: "visão computacional" },
                { value: "IoT", label: "automação de tampas" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 px-6 py-5 text-center shadow-lg"
                >
                  <p className="text-3xl font-black text-white drop-shadow-lg mb-1">{value}</p>
                  <p className="text-white/70 text-sm leading-snug">{label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Features */}
        <section id="funcionalidades" className="scroll-mt-16 flex items-center justify-center px-6 py-20">
          <div className="max-w-7xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-emerald-300 font-semibold uppercase tracking-widest text-sm mb-3 drop-shadow">
                Funcionalidades
              </p>
              <h2 className="text-3xl sm:text-5xl font-black text-white drop-shadow-2xl leading-tight">
                Tudo que o EcoScanner{" "}
                <br className="hidden md:block" />
                <span className="text-sky-300">oferece</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <FeatureCard
                icon={Lock}
                title="Sistema de Bloqueio"
                description="Abertura condicionada à classificação; resultados de baixa confiança não acionam a tampa virtual."
                delay={0.1}
              />
              <FeatureCard
                icon={Leaf}
                title="Impacto Ambiental"
                description="Busca reduzir a contaminação de materiais recicláveis."
                delay={0.2}
              />
              <FeatureCard
                icon={Users}
                title="Educação Ambiental"
                description="Feedback instantâneo que educa os usuários sobre práticas corretas de descarte."
                delay={0.3}
              />
              <FeatureCard
                icon={Recycle}
                title="Reciclagem Eficiente"
                description="Incentiva a reciclagem através da separação adequada."
                delay={0.4}
              />
            </div>
          </div>
        </section>

        {/* How it Works */}
        <section id="como-funciona" className="scroll-mt-16 flex items-center justify-center px-6 py-20">
          <div className="max-w-5xl mx-auto w-full">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-16"
            >
              <p className="text-emerald-300 font-semibold uppercase tracking-widest text-sm mb-3 drop-shadow">
                Passo a passo
              </p>
              <h2 className="text-3xl sm:text-5xl font-black text-white drop-shadow-2xl leading-tight">
                Como <span className="text-sky-300">Funciona</span>
              </h2>
            </motion.div>

            <div className="relative space-y-6">
              {/* vertical connector */}
              <div className="absolute left-[31px] top-16 bottom-16 w-0.5 bg-gradient-to-b from-emerald-400/60 via-sky-400/40 to-transparent hidden md:block" />

              {[
                {
                  n: "1",
                  title: "Identificação do Resíduo",
                  body: "A câmera captura a imagem e o modelo de IA estima a categoria: papel, plástico ou metal.",
                },
                {
                  n: "2",
                  title: "Validação Inteligente",
                  body: "O sistema compara o tipo de resíduo identificado com a categoria da lixeira. Se houver correspondência, a tampa se abre automaticamente.",
                },
                {
                  n: "3",
                  title: "Bloqueio e Orientação",
                  body: "Se a confiança for insuficiente, nenhuma tampa virtual é aberta. O modelo de três classes não garante detectar materiais desconhecidos.",
                },
              ].map(({ n, title, body }, i) => (
                <GlassCard key={n} delay={0.2 + i * 0.2}>
                  <div className="flex items-start gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400/60 to-sky-500/60 backdrop-blur-sm border-2 border-white/40 flex items-center justify-center shadow-xl relative z-10">
                      <span className="text-2xl font-black text-white drop-shadow-lg">{n}</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-2 drop-shadow-lg">{title}</h3>
                      <p className="text-white/90 text-lg leading-relaxed drop-shadow-md">{body}</p>
                    </div>
                  </div>
                </GlassCard>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="mt-14 text-center"
            >
              <a href="./laboratorio/" className="inline-flex items-center gap-3 rounded-2xl px-7 py-4 bg-emerald-300 hover:bg-emerald-200 text-[#052e27] font-bold transition-colors">Testar o EcoScanner Virtual <ArrowRight className="w-5 h-5"/></a>
            </motion.div>
          </div>
        </section>

        {/* Créditos de contribuição */}
        <section id="creditos" aria-labelledby="creditos-titulo" className="scroll-mt-16 px-6 py-16">
          <div className="max-w-5xl mx-auto">
            <GlassCard>
              <div className="rounded-2xl bg-[#062e29] p-6 sm:p-10 text-white">
                <p className="text-emerald-300 text-sm font-bold uppercase tracking-widest mb-3">Concepção, inovação e educação</p>
                <h2 id="creditos-titulo" className="text-3xl sm:text-4xl font-black mb-8">Autoria e contribuições</h2>
                <div className="border-l-4 border-emerald-300 pl-5 sm:pl-7">
                  <p className="text-emerald-300 font-semibold mb-3">Idealização, desenvolvimento tecnológico e orientação</p>
                  <h3 className="text-2xl sm:text-3xl font-bold leading-tight mb-4">Profa. Me. Mônica de Souza Oliveira do Nascimento</h3>
                  <p className="text-white/90 text-lg leading-relaxed">Idealizadora do EcoScanner, responsável pela concepção da solução, arquitetura tecnológica, viabilização dos recursos materiais e orientação científica, técnica e pedagógica do projeto.</p>
                </div>
                <div className="mt-8 pt-7 border-t border-white/20">
                  <h3 className="text-xl font-bold mb-3">Participação discente</h3>
                  <p className="text-white/90 text-lg leading-relaxed">Projeto desenvolvido em contexto educacional com a participação dos estudantes do Curso Técnico em Desenvolvimento de Sistemas, valorizando a aprendizagem prática, a interdisciplinaridade e as contribuições da equipe, incluindo a criação da landing page original.</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </section>


        <footer className="py-16 px-6">
          <div className="max-w-7xl mx-auto">
            <GlassCard>
              <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-400/60 to-sky-400/60 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-lg">
                    <Recycle className="w-6 h-6 text-white drop-shadow" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-white drop-shadow-lg">EcoScanner</h3>
                    <p className="text-white/70 text-sm">Juntos por um futuro mais sustentável</p>
                  </div>
                </div>
                <p className="text-white/60 text-sm">
                  Projeto multidisciplinar · 2026 · Idealização e orientação: Profa. Me. Mônica Nascimento
                </p>
              </div>
            </GlassCard>
          </div>
        </footer>

      </div>
    </div>
  );
}
