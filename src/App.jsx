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
import FpsMonitor from './components/FpsMonitor'
import ScrollProgress from './components/ScrollProgress'
import CursorGlow from './components/CursorGlow'
import ShowcaseWall from './components/ShowcaseWall'
import SplashScreen from './components/SplashScreen'
import ShutdownScreen from './components/ShutdownScreen'
import GlobalGlitch, { GlitchToggle } from './components/GlobalGlitch'
import ClickParticles from './components/ClickParticles'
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
  const [glitchOn, setGlitchOn] = useState(true)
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
    if (!sceneEnabled) return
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
  }, [sceneEnabled])

  return (
    <MotionConfig reducedMotion="user">
      <ErrorBoundary>
        {!booted && <SplashScreen onFinish={onFinish} />}
        {shutdown && <ShutdownScreen onClose={onClose} />}

        {loggedIn && sceneEnabled && (
          <div className="fixed inset-0 z-0 pointer-events-none">
            <Suspense fallback={null}>
              <SceneCanvas scrollP={scrollP} isMobile={isMobile} />
            </Suspense>
          </div>
        )}

        {booted && !loggedIn && <LoginScreen onLogin={onLogin} />}

        {loggedIn && (
          <div className={`bg-[#080c14] text-[#f1f5f9] min-h-screen scanlines transition-all duration-[1200ms] ease-in-out ${
            closing ? 'opacity-0 scale-[0.97] pointer-events-none overflow-hidden' : ''
          }`}>
            <div className="relative z-10">
              <Navbar />
              <MemoHero onReplayIntro={onStartIntro} sceneEnabled={sceneEnabled} onSceneToggle={() => setSceneEnabled(p => !p)} />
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

            {!isMobile && !prefersReducedMotion && <FpsMonitor />}
            <ScrollProgress />
            {!isMobile && !prefersReducedMotion && <CursorGlow />}
            <SoundToggle />
            {!isMobile && !prefersReducedMotion && <GlobalGlitch enabled={glitchOn} />}
            {!isMobile && !prefersReducedMotion && <ClickParticles />}
            <ScrollToTop />
            <Toast />
            <DynamicTitle />
            <ConsoleArt />
            <SectionReveal />
            <ThemeSwitcher />
            <KeyboardShortcuts />
            <SectionBreadcrumb />
            <SectionCounter />
            {!isMobile && !prefersReducedMotion && <GlitchToggle enabled={glitchOn} onToggle={() => setGlitchOn(p => !p)} />}
          </div>
        )}
      </ErrorBoundary>
    </MotionConfig>
  )
}
