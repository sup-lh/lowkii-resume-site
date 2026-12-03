import { useState } from 'react'
import { Github } from 'lucide-react'
import { RESUME_PROFILE } from './data/resumeData'
import { useMotionInput } from './hooks/useMotionInput'
import { ContactSection } from './components/ContactSection'
import { HeroStage } from './components/HeroStage'
import { ResumeShowcase, type ShowcaseTab } from './components/ResumeShowcase'
import { ScrollRail } from './components/ScrollRail'

export function App() {
  const motion = useMotionInput()
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('projects')

  const jumpToTab = (tab: ShowcaseTab) => {
    setActiveTab(tab)
    const el = document.getElementById('showcase')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#141414] graph-paper">
      {/* Ultra-minimal floating top bar aligned to exact 780px editorial column (matching oiloil.org) */}
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-white/75 backdrop-blur-md">
        <div className="max-w-[780px] mx-auto h-full px-6 sm:px-4 flex items-center justify-between text-[12px]">
          <a
            href="#hero"
            className="inline-flex items-center gap-2 font-mono-tech tracking-[0.12em] text-[#555555] hover:text-[#141414] transition-colors"
          >
            <span className="w-1.5 h-1.5 rounded-full border border-[#888888]" />
            <span>{RESUME_PROFILE.upperHandle}®</span>
          </a>

          <nav className="flex items-center gap-5 sm:gap-6 text-[#777777]">
            <button
              type="button"
              onClick={() => jumpToTab('projects')}
              className={`hidden sm:inline transition-colors cursor-pointer ${
                activeTab === 'projects'
                  ? 'text-[#141414] font-medium'
                  : 'hover:text-[#141414]'
              }`}
            >
              项目
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('experience')}
              className={`hidden sm:inline transition-colors cursor-pointer ${
                activeTab === 'experience'
                  ? 'text-[#141414] font-medium'
                  : 'hover:text-[#141414]'
              }`}
            >
              经历
            </button>
            <button
              type="button"
              onClick={() => jumpToTab('skills')}
              className={`hidden sm:inline transition-colors cursor-pointer ${
                activeTab === 'skills'
                  ? 'text-[#141414] font-medium'
                  : 'hover:text-[#141414]'
              }`}
            >
              技能
            </button>
            <a
              href="#contact"
              className="hidden sm:inline hover:text-[#141414] transition-colors"
            >
              联系
            </a>
            <a
              href={RESUME_PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 font-mono-tech text-[11px] text-[#555555] hover:text-[#141414] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>github.com/sup-lh</span>
            </a>
          </nav>
        </div>
      </header>

      {/* Far-left vertical scroll progress rail (00 -> 99) */}
      <ScrollRail />

      <main className="flex-1">
        <HeroStage
          mode={motion.mode}
          nx={motion.nx}
          ny={motion.ny}
          clientX={motion.clientX}
          clientY={motion.clientY}
        />

        <ResumeShowcase activeTab={activeTab} onTabChange={setActiveTab} />

        <ContactSection />
      </main>
    </div>
  )
}

export default App
