import { useRef, useEffect, useState, useCallback, memo, lazy, Suspense } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import ErrorBoundary from './components/ErrorBoundary'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Learning from './components/Learning'
import Projects from './components/Projects'
import DemoLauncher from './components/DemoLauncher'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import ShowcaseWall from './components/ShowcaseWall'
import SplashScreen from './components/SplashScreen'
import ShutdownScreen from './components/ShutdownScreen'
import GlobalGlitch from './components/GlobalGlitch'
import ScrollToTop from './components/ScrollToTop'
import Toast from './components/Toast'
import DynamicTitle from './components/DynamicTitle'
import ConsoleArt from './components/ConsoleArt'
import SectionReveal from './components/SectionReveal'
import SoundToggle from './components/SoundEngine'
import { onShutdown } from './lib/shutdown'
import ThemeSwitcher from './components/ThemeSwitcher'
import KeyboardShortcuts from './components/KeyboardShortcuts'
import SectionBreadcrumb from './components/SectionBreadcrumb'
import StatsCounter from './components/StatsCounter'
import SectionCounter from './components/SectionCounter'
import LoginScreen from './components/LoginScreen'
import useIsMobile from './hooks/useIsMobile'

const SceneCanvas = lazy(() => import('./components/SceneCanvas'))
const WasmDemo = lazy(() => import('./components/WasmDemo'))
const WebGPUDemo = lazy(() => import('./components/WebGPUDemo'))

const MemoHero = memo(Hero)
const MemoAbout = memo(About)
const MemoSkills = memo(Skills)
const MemoLearning = memo(Learning)
const MemoProjects = memo(Projects)
const MemoShowcaseWall = memo(ShowcaseWall)
const MemoWasmDemo = memo(WasmDemo)
const MemoWebGPUDemo = memo(WebGPUDemo)
const MemoContact = memo(Contact)
const MemoFooter = memo(Footer)

export default function App() {
  const [booted, setBooted] = useState(true)
  const [loggedIn, setLoggedIn] = useState(true)
  const [sceneEnabled, setSceneEnabled] = useState(false)
  const [shutdown, setShutdown] = useState(false)
  const [closing, setClosing] = useState(false)
  const [focusMode, setFocusMode] = useState(false)
  const [scrollP, setScrollP] = useState(0)
  const scrollRaf = useRef(null)
  const isMobile = useIsMobile()
  const prefersReducedMotion = useReducedMotion()

  const onFinish = useCallback(() => setBooted(true), [])
  const onLogin = useCallback(() => setLoggedIn(true), [])
  const onStartIntro = useCallback(() => {
    setSceneEnabled(false)
    setBooted(false)
    setLoggedIn(false)
  }, [])
  const onClose = useCallback(() => {
    setClosing(false); setShutdown(false)
    try { window.close() } catch {}
  }, [])

  useEffect(() => {
    let shutdownTimer
    onShutdown(() => {
      setClosing(true)
      shutdownTimer = setTimeout(() => { setClosing(false); setShutdown(true) }, 1200)
    })
    return () => clearTimeout(shutdownTimer)
  }, [])

  useEffect(() => {
    if (!sceneEnabled || focusMode) return
    const onScroll = () => {
      if (scrollRaf.current) cancelAnimationFrame(scrollRaf.current)
      scrollRaf.current = requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - window.innerHeight
        setScrollP(max > 0 ? window.scrollY / max : 0)
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(scrollRaf.current) }
  }, [sceneEnabled, focusMode])

  const toggleFocusMode = () => {
    if (!focusMode) setSceneEnabled(false)
    setFocusMode(!focusMode)
  }

  return (
    <MotionConfig reducedMotion={focusMode ? 'always' : 'user'}>
      <ErrorBoundary>
        {!booted && <SplashScreen onFinish={onFinish} focusMode={focusMode} />}
        {shutdown && <ShutdownScreen onClose={onClose} />}

        {loggedIn && sceneEnabled && !focusMode && (
          <div className="fixed inset-0 z-0 pointer-events-none">
            <Suspense fallback={null}>
              <SceneCanvas scrollP={scrollP} isMobile={isMobile} />
            </Suspense>
          </div>
        )}

        {booted && !loggedIn && <LoginScreen onLogin={onLogin} focusMode={focusMode} />}

        {loggedIn && (
          <div className={`bg-[#080c14] text-[#f1f5f9] min-h-screen transition-all duration-[1200ms] ease-in-out ${
            focusMode ? 'focus-mode' : 'scanlines'
          } ${
            closing ? 'opacity-0 scale-[0.97] pointer-events-none overflow-hidden' : ''
          }`}>
            <div className="relative z-10">
              <Navbar />
              <MemoHero
                onReplayIntro={onStartIntro}
                sceneEnabled={sceneEnabled && !focusMode}
                focusMode={focusMode}
                onSceneToggle={() => {
                  if (!focusMode) setSceneEnabled(p => !p)
                }}
              />
              <MemoAbout />
              <MemoSkills />
              <MemoLearning />
              <MemoProjects />
              <MemoShowcaseWall />
              <DemoLauncher
                id="wasm"
                title="WASM benchmark"
                description="Compare C++ compiled to WebAssembly against JavaScript."
                Demo={MemoWasmDemo}
              />
              <DemoLauncher
                id="gpu"
                title="Solar system simulation"
                description="Explore a C++ WebAssembly N-body simulation rendered with WebGPU."
                Demo={MemoWebGPUDemo}
              />
              <StatsCounter />
              <MemoContact />
              <MemoFooter />
            </div>

            <ScrollProgress />
            {!focusMode && !isMobile && !prefersReducedMotion && <CursorGlow />}
            {!focusMode && <SoundToggle />}
            {!focusMode && !isMobile && !prefersReducedMotion && <GlobalGlitch enabled />}
            <ScrollToTop />
            <Toast />
            <DynamicTitle />
            <ConsoleArt />
            <SectionReveal />
            <ThemeSwitcher />
            <KeyboardShortcuts />
            <SectionBreadcrumb />
            <SectionCounter />
            <button
              type="button"
              onClick={toggleFocusMode}
              aria-pressed={focusMode}
              aria-label={`${focusMode ? 'Disable' : 'Enable'} Minimal / Focus Mode`}
              title={`${focusMode ? 'Disable' : 'Enable'} Minimal / Focus Mode`}
              className="fixed bottom-3 right-[104px] z-[999] flex items-center gap-1.5 rounded border px-2 py-1 text-[10px] font-mono transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#22d3ee]"
              style={{
                background: 'rgba(8,12,20,0.9)',
                borderColor: focusMode ? 'rgba(52,211,153,0.5)' : 'rgba(30,41,59,0.8)',
                color: focusMode ? '#34d399' : '#94a3b8',
              }}
            >
              <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${focusMode ? 'bg-[#34d399]' : 'bg-[#64748b]'}`} />
              <span>Focus mode</span>
              <span className="text-[#64748b]">{focusMode ? 'on' : 'off'}</span>
            </button>
          </div>
        )}
      </ErrorBoundary>
    </MotionConfig>
  )
}
