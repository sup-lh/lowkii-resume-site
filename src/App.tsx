import { Github } from 'lucide-react'
import { useMotionInput } from './hooks/useMotionInput'
import { HeroStage } from './components/HeroStage'
import { ScrollFoldStage } from './components/ScrollFoldStage'
import { VectorWorkshop } from './components/VectorWorkshop'
import { PipelineSection } from './components/PipelineSection'

export function App() {
  const motion = useMotionInput()

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {/* Ultra-minimal floating top bar aligned to the exact 780px editorial column (matching oiloil.org) */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/70 backdrop-blur-md">
        <div className="max-w-[780px] mx-auto h-full px-6 sm:px-4 flex items-center justify-between text-[12px]">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-mono-tech tracking-[0.12em] text-[#555555] hover:text-[#111111] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full border border-[#888888]" />
            <span>DAHON P10®</span>
          </a>

          <nav className="flex items-center gap-6 text-[#777777]">
            <a href="#fold-stage" className="hidden sm:inline hover:text-[#111111] transition-colors">
              矢量折叠
            </a>
            <a href="#workshop" className="hidden sm:inline hover:text-[#111111] transition-colors">
              简笔工坊
            </a>
            <a href="#pipeline" className="hidden sm:inline hover:text-[#111111] transition-colors">
              架构
            </a>
            <a
              href="https://github.com/sup-lh/douyin-dahon-p10-motion"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#555555] hover:text-[#111111] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>sup-lh/douyin-dahon-p10-motion</span>
            </a>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <HeroStage
          mode={motion.mode}
          nx={motion.nx}
          ny={motion.ny}
          clientX={motion.clientX}
          clientY={motion.clientY}
          simTiltX={motion.simTiltX}
          simTiltY={motion.simTiltY}
          setSimTilt={motion.setSimTilt}
          onSelectMode={motion.setMode}
          onRequestGyro={motion.requestGyroPermission}
        />

        <ScrollFoldStage />

        <VectorWorkshop />

        <PipelineSection />
      </main>

      <footer className="bg-white border-t border-[#111111]/8 py-8 px-6 sm:px-10">
        <div className="max-w-[1140px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono-tech text-[#9A9A9A]">
          <span>DAHON P10 × PURE VECTOR LINE ART</span>
          <span>Pure SVG · 2.5D Parametric Kinematics · ∞ DPI Sharp</span>
        </div>
      </footer>
    </div>
  )
}

export default App
