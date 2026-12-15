import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Search,
  Maximize2,
  Minimize2,
  List,
  RotateCcw,
  Sparkles,
  GraduationCap,
  Compass,
  Type,
  X,
} from 'lucide-react'
import { flipbookChapters } from '../data/flipbookData'

const CHAPTER_THEMES = {
  '01': { accent: '#173F35', soft: 'rgba(23,63,53,0.08)', badge: '#173F35', badgeText: '#EBCB63' },
  '02': { accent: '#7c2d12', soft: 'rgba(124,45,18,0.08)', badge: '#7c2d12', badgeText: '#FEF3C7' },
  '03': { accent: '#1e3a8a', soft: 'rgba(30,58,138,0.08)', badge: '#1e3a8a', badgeText: '#DBEAFE' },
  '04': { accent: '#0f766e', soft: 'rgba(15,118,110,0.08)', badge: '#0f766e', badgeText: '#CCFBF1' },
  '05': { accent: '#1d4ed8', soft: 'rgba(29,78,216,0.08)', badge: '#1d4ed8', badgeText: '#E0E7FF' },
}

function buildBookPages() {
  const pages = []

  // Page 1: Front Cover
  pages.push({
    id: 'cover',
    kind: 'cover',
    pageNumber: 1,
    chapterNumber: '00',
    chapterLabel: 'Cover',
    title: 'Core & Research Flipbook',
  })

  // Page 2: Table of Contents
  pages.push({
    id: 'toc',
    kind: 'toc',
    pageNumber: 2,
    chapterNumber: '00',
    chapterLabel: 'Contents',
    title: 'Table of Contents',
  })

  // Pages 3..19: All faculty profiles from the 5 Drive files in exact alphabetical order
  let pageNum = 3
  const chapterStartPages = {}
  const facultyIndex = []

  for (const ch of flipbookChapters) {
    chapterStartPages[ch.chapterNumber] = pageNum
    for (const fac of ch.faculty) {
      const entry = {
        id: `fac-${pageNum}`,
        kind: 'faculty',
        pageNumber: pageNum,
        chapterNumber: ch.chapterNumber,
        chapterLabel: ch.chapter,
        chapterFull: ch.chapterFull,
        sourceTitle: ch.sourceTitle,
        faculty: fac,
      }
      pages.push(entry)
      facultyIndex.push({
        name: fac.name,
        chapter: ch.chapter,
        chapterNumber: ch.chapterNumber,
        pageNumber: pageNum,
        pageIndex: pageNum - 1,
        searchText: `${fac.name} ${ch.chapter} ${ch.chapterFull} ${fac.background.join(' ')} ${fac.expectations.join(' ')}`.toLowerCase(),
      })
      pageNum += 1
    }
  }

  // Page 20: Back Cover
  pages.push({
    id: 'back',
    kind: 'back',
    pageNumber: pageNum,
    chapterNumber: 'End',
    chapterLabel: 'Closing',
    title: 'Department Research Guide',
  })

  return { pages, chapterStartPages, facultyIndex }
}

function PageContent({ page, totalPages, onJumpToPage, chapterStartPages, textScale, isDesktopSpread }) {
  const scrollClass = isDesktopSpread ? 'overflow-y-auto pr-1' : ''
  const bodySize = textScale === 'sm' ? '0.82rem' : textScale === 'lg' ? '0.98rem' : '0.89rem'

  if (page.kind === 'cover') {
    return (
      <div
        className="h-full w-full flex flex-col justify-between p-7 sm:p-10 relative overflow-hidden select-none"
        style={{
          background: 'linear-gradient(145deg, #12332B 0%, #173F35 55%, #1E5246 100%)',
          color: '#F7F5EE',
        }}
      >
        {/* Decorative architectural blueprint lines */}
        <div
          className="absolute inset-0 opacity-10 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #EBCB63 1px, transparent 1px), linear-gradient(to bottom, #EBCB63 1px, transparent 1px)',
            backgroundSize: '32px 32px',
          }}
        />
        <div
          className="absolute -right-20 -top-20 w-64 h-64 rounded-full pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(235,203,99,0.22) 0%, transparent 70%)' }}
        />

        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center font-extrabold text-sm shadow-md"
              style={{ background: '#EBCB63', color: '#173F35' }}
            >
              CE
            </div>
            <div>
              <p className="text-[11px] font-mono uppercase tracking-widest" style={{ color: '#EBCB63' }}>
                IIT Bombay
              </p>
              <p className="text-xs font-semibold" style={{ color: 'rgba(247,245,238,0.8)' }}>
                Civil DAMP Compendium
              </p>
            </div>
          </div>
          <span
            className="text-[11px] font-mono px-2.5 py-1 rounded-full"
            style={{ background: 'rgba(235,203,99,0.16)', color: '#EBCB63', border: '1px solid rgba(235,203,99,0.35)' }}
          >
            5 Chapters · {totalPages} Pages
          </span>
        </div>

        <div className="relative z-10 my-auto py-8">
          <div
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4"
            style={{ background: 'rgba(255,255,255,0.1)', color: '#EBCB63' }}
          >
            <Sparkles size={12} /> Core & Research Handbook
          </div>
          <h2
            className="font-extrabold tracking-tight mb-4"
            style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.5rem)', lineHeight: 1.12, color: '#FFFFFF' }}
          >
            Civil Engineering Faculty &amp; Research Flipbook
          </h2>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(247,245,238,0.82)', maxWidth: '42ch' }}>
            Explore faculty research profiles, emerging civil engineering frontiers, and how undergraduates can get involved in BTPs, IDPs, and lab research.
          </p>

          <div className="space-y-1.5 mb-7 border-l-2 pl-3.5" style={{ borderColor: 'rgba(235,203,99,0.55)' }}>
            {flipbookChapters.map(ch => (
              <div key={ch.chapterNumber} className="flex items-center gap-2 text-xs" style={{ color: '#DDD9CC' }}>
                <span className="font-mono font-bold" style={{ color: '#EBCB63' }}>{ch.chapterNumber}</span>
                <span className="font-medium">{ch.chapterFull}</span>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onJumpToPage(1)}
            className="btn-primary shadow-lg"
          >
            <BookOpen size={16} />
            Open Flipbook
            <ChevronRight size={16} />
          </button>
        </div>

        <div
          className="relative z-10 pt-4 flex items-center justify-between text-[11px] font-mono"
          style={{ borderTop: '1px solid rgba(235,203,99,0.2)', color: 'rgba(247,245,238,0.65)' }}
        >
          <span>Department Academic Mentorship Program</span>
          <span>Alphabetical Edition</span>
        </div>
      </div>
    )
  }

  if (page.kind === 'toc') {
    return (
      <div className="h-full flex flex-col p-6 sm:p-8" style={{ background: '#FFFDF8', color: '#20241F' }}>
        <div className="flex items-center justify-between pb-3 mb-4" style={{ borderBottom: '1px solid #E8E5DC' }}>
          <span className="text-[11px] font-mono font-bold uppercase tracking-widest" style={{ color: '#173F35' }}>
            Contents · Alphabetical Order
          </span>
          <span className="text-[11px] font-mono" style={{ color: '#8A8F88' }}>
            Page {page.pageNumber} / {totalPages}
          </span>
        </div>

        <h3 className="font-extrabold text-xl sm:text-2xl mb-1" style={{ color: '#173F35' }}>
          Table of Contents
        </h3>
        <p className="text-xs mb-4" style={{ color: '#5A5F59' }}>
          Select any specialization or faculty profile below to flip directly to that page.
        </p>

        <div className={`flex-1 space-y-3 ${scrollClass}`}>
          {flipbookChapters.map(ch => {
            const theme = CHAPTER_THEMES[ch.chapterNumber] || CHAPTER_THEMES['01']
            const startP = chapterStartPages[ch.chapterNumber]
            return (
              <div
                key={ch.chapterNumber}
                className="rounded-xl p-3 transition-colors"
                style={{ background: '#F7F5EE', border: '1px solid #E8E5DC' }}
              >
                <button
                  type="button"
                  onClick={() => onJumpToPage(startP - 1)}
                  className="w-full flex items-center justify-between gap-2 text-left mb-2 cursor-pointer group"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0"
                      style={{ background: theme.badge, color: theme.badgeText }}
                    >
                      {ch.chapterNumber}
                    </span>
                    <span className="font-bold text-xs sm:text-sm truncate group-hover:underline" style={{ color: '#20241F' }}>
                      {ch.chapterFull}
                    </span>
                  </div>
                  <span className="text-[11px] font-mono shrink-0" style={{ color: '#8A8F88' }}>
                    p.{startP}
                  </span>
                </button>

                <div className="flex flex-wrap gap-1.5">
                  {ch.faculty.map((fac, idx) => {
                    const pNum = startP + idx
                    return (
                      <button
                        key={fac.name}
                        type="button"
                        onClick={() => onJumpToPage(pNum - 1)}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg transition-all cursor-pointer hover:shadow-xs"
                        style={{
                          background: '#FFFFFF',
                          border: '1px solid #DDD9CC',
                          color: '#20241F',
                        }}
                      >
                        {fac.name} <span className="font-mono text-[10px]" style={{ color: '#8A8F88' }}>· {pNum}</span>
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  if (page.kind === 'back') {
    return (
      <div
        className="h-full w-full flex flex-col justify-between p-7 sm:p-10 relative overflow-hidden"
        style={{
          background: 'linear-gradient(155deg, #173F35 0%, #112E27 100%)',
          color: '#F7F5EE',
        }}
      >
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: '#EBCB63' }}>
            Civil DAMP · IIT Bombay
          </span>
          <span className="text-[11px] font-mono" style={{ color: 'rgba(247,245,238,0.65)' }}>
            Page {page.pageNumber} / {totalPages}
          </span>
        </div>

        <div className="my-auto py-8 max-w-md mx-auto text-center">
          <div
            className="w-14 h-14 rounded-2xl mx-auto mb-5 flex items-center justify-center"
            style={{ background: 'rgba(235,203,99,0.16)', color: '#EBCB63', border: '1px solid rgba(235,203,99,0.35)' }}
          >
            <GraduationCap size={26} />
          </div>
          <h3 className="font-extrabold text-2xl sm:text-3xl mb-3" style={{ color: '#FFFFFF' }}>
            Start Your Research Journey
          </h3>
          <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(247,245,238,0.8)' }}>
            You have reached the end of the Core &amp; Research Flipbook covering all 5 departmental compendiums in alphabetical order. Read recent papers, reach out with concise tailored emails, and talk to your DAMP mentors before approaching faculty.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onJumpToPage(0)}
              className="btn-primary"
            >
              <RotateCcw size={15} />
              Back to Cover
            </button>
            <button
              type="button"
              onClick={() => onJumpToPage(1)}
              className="btn-secondary"
            >
              <List size={15} />
              Table of Contents
            </button>
          </div>
        </div>

        <div
          className="pt-4 flex items-center justify-between text-[11px] font-mono"
          style={{ borderTop: '1px solid rgba(235,203,99,0.2)', color: 'rgba(247,245,238,0.65)' }}
        >
          <span>5 Source Compendiums · 17 Faculty Profiles</span>
          <span>End of Flipbook</span>
        </div>
      </div>
    )
  }

  // Faculty profile page
  const theme = CHAPTER_THEMES[page.chapterNumber] || CHAPTER_THEMES['01']
  const { faculty } = page

  return (
    <div className="h-full flex flex-col p-6 sm:p-8" style={{ background: '#FFFDF8', color: '#20241F' }}>
      {/* Running header */}
      <div className="flex items-center justify-between gap-2 pb-3 mb-4 shrink-0" style={{ borderBottom: '1px solid #E8E5DC' }}>
        <div className="flex items-center gap-2 min-w-0">
          <span
            className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full shrink-0"
            style={{ background: theme.badge, color: theme.badgeText }}
          >
            Ch. {page.chapterNumber}
          </span>
          <span className="text-[11px] font-semibold uppercase tracking-wider truncate" style={{ color: '#5A5F59' }}>
            {page.chapterFull}
          </span>
        </div>
        <span className="text-[11px] font-mono shrink-0" style={{ color: '#8A8F88' }}>
          {page.pageNumber} / {totalPages}
        </span>
      </div>

      {/* Scrollable body on fixed-height desktop spread, natural flow on mobile */}
      <div className={`flex-1 space-y-4 ${scrollClass}`}>
        <div>
          <h3 className="font-extrabold text-xl sm:text-2xl tracking-tight" style={{ color: '#173F35', lineHeight: 1.2 }}>
            {faculty.name}
          </h3>
          <p className="text-xs font-medium mt-0.5" style={{ color: '#8A8F88' }}>
            {page.chapterFull} · Source: {page.sourceTitle}
          </p>
        </div>

        {/* Research & Academic Background */}
        <div
          className="rounded-2xl p-4"
          style={{ background: '#F7F5EE', border: '1px solid #E8E5DC' }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <Compass size={14} style={{ color: theme.accent }} />
            <h4 className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.accent }}>
              Research &amp; Academic Background
            </h4>
          </div>
          <div className="space-y-2.5 leading-relaxed" style={{ fontSize: bodySize, color: '#2F342E' }}>
            {faculty.background.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>

        {/* What Students Are Expected to Do */}
        <div
          className="rounded-2xl p-4"
          style={{
            background: theme.soft,
            border: '1px solid rgba(23,63,53,0.14)',
            borderLeft: `4px solid ${theme.accent}`,
          }}
        >
          <div className="flex items-center gap-1.5 mb-2">
            <GraduationCap size={14} style={{ color: theme.accent }} />
            <h4 className="text-xs font-extrabold uppercase tracking-wider" style={{ color: theme.accent }}>
              What Students Are Expected to Do
            </h4>
          </div>
          <div className="space-y-2.5 leading-relaxed" style={{ fontSize: bodySize, color: '#2F342E' }}>
            {faculty.expectations.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Running footer */}
      <div className="pt-3 mt-3 flex items-center justify-between text-[10px] font-mono shrink-0" style={{ borderTop: '1px solid #F0EDE3', color: '#8A8F88' }}>
        <span>Civil DAMP · Core &amp; Research Flipbook</span>
        <span>Page {page.pageNumber}</span>
      </div>
    </div>
  )
}

export default function ResearchFlipbook() {
  const { pages, chapterStartPages, facultyIndex } = useMemo(() => buildBookPages(), [])
  const totalPages = pages.length

  // Build 2-page spreads for desktop: [Cover], [2,3], [4,5], ..., [18,19], [Back]
  const spreads = useMemo(() => {
    const list = [{ type: 'cover', left: null, right: pages[0] }]
    for (let i = 1; i < pages.length - 1; i += 2) {
      list.push({
        type: 'spread',
        left: pages[i],
        right: pages[i + 1] || null,
      })
    }
    list.push({ type: 'back', left: pages[pages.length - 1], right: null })
    return list
  }, [pages])

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  )
  const [preferSingle, setPreferSingle] = useState(false)
  const useSpreadMode = isDesktop && !preferSingle

  const [pageIndex, setPageIndex] = useState(0)
  const [spreadIndex, setSpreadIndex] = useState(0)
  const [flipAnim, setFlipAnim] = useState(null) // { dir: 'next' | 'prev', fromSpread, toSpread } or { dir, phase: 'out' | 'in' }
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [showTocDrawer, setShowTocDrawer] = useState(false)
  const [textScale, setTextScale] = useState('md')

  const stageRef = useRef(null)
  const touchStartX = useRef(null)
  const touchStartY = useRef(null)
  const timerRef = useRef(null)

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  // Sync fullscreen state with native Fullscreen API
  useEffect(() => {
    const onFsChange = () => {
      if (!document.fullscreenElement) setIsFullscreen(false)
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  const toggleFullscreen = async () => {
    if (!stageRef.current) return
    try {
      if (!document.fullscreenElement) {
        await stageRef.current.requestFullscreen()
        setIsFullscreen(true)
      } else {
        await document.exitFullscreen()
        setIsFullscreen(false)
      }
    } catch {
      setIsFullscreen(prev => !prev)
    }
  }

  const getSpreadForPage = useCallback((pIdx) => {
    if (pIdx <= 0) return 0
    if (pIdx >= pages.length - 1) return spreads.length - 1
    return Math.floor((pIdx - 1) / 2) + 1
  }, [pages.length, spreads.length])

  const flipToSpread = useCallback((targetSpread) => {
    if (flipAnim || targetSpread === spreadIndex || targetSpread < 0 || targetSpread >= spreads.length) return
    const dir = targetSpread > spreadIndex ? 'next' : 'prev'
    const currentSp = spreads[spreadIndex]
    const targetSp = spreads[targetSpread]

    // Use 3D leaf flip between 2-page spreads
    if (currentSp.type === 'spread' && targetSp.type === 'spread' && Math.abs(targetSpread - spreadIndex) === 1) {
      setFlipAnim({ mode: 'spread', dir, fromSpread: spreadIndex, toSpread: targetSpread })
      timerRef.current = setTimeout(() => {
        setSpreadIndex(targetSpread)
        const firstPage = targetSp.left || targetSp.right
        if (firstPage) setPageIndex(firstPage.pageNumber - 1)
        setFlipAnim(null)
      }, 610)
    } else {
      // Opening cover, closing back cover, or multi-spread chapter jump
      setFlipAnim({ mode: 'fade', dir })
      timerRef.current = setTimeout(() => {
        setSpreadIndex(targetSpread)
        const firstPage = targetSp.left || targetSp.right
        if (firstPage) setPageIndex(firstPage.pageNumber - 1)
        setFlipAnim(null)
      }, 220)
    }
  }, [flipAnim, spreadIndex, spreads])

  const flipToPage = useCallback((targetIdx) => {
    if (flipAnim || targetIdx < 0 || targetIdx >= totalPages) return
    if (useSpreadMode) {
      const targetSp = getSpreadForPage(targetIdx)
      setPageIndex(targetIdx)
      flipToSpread(targetSp)
      setShowTocDrawer(false)
      return
    }
    if (targetIdx === pageIndex) {
      setShowTocDrawer(false)
      return
    }
    const dir = targetIdx > pageIndex ? 'next' : 'prev'
    setFlipAnim({ mode: 'single', phase: 'out', dir })
    timerRef.current = setTimeout(() => {
      setPageIndex(targetIdx)
      setSpreadIndex(getSpreadForPage(targetIdx))
      setFlipAnim({ mode: 'single', phase: 'in', dir })
      timerRef.current = setTimeout(() => {
        setFlipAnim(null)
      }, 280)
    }, 220)
    setShowTocDrawer(false)
  }, [flipAnim, totalPages, useSpreadMode, getSpreadForPage, flipToSpread, pageIndex])

  const handleNext = useCallback(() => {
    if (useSpreadMode) {
      if (spreadIndex < spreads.length - 1) flipToSpread(spreadIndex + 1)
    } else {
      if (pageIndex < totalPages - 1) flipToPage(pageIndex + 1)
    }
  }, [useSpreadMode, spreadIndex, spreads.length, flipToSpread, pageIndex, totalPages, flipToPage])

  const handlePrev = useCallback(() => {
    if (useSpreadMode) {
      if (spreadIndex > 0) flipToSpread(spreadIndex - 1)
    } else {
      if (pageIndex > 0) flipToPage(pageIndex - 1)
    }
  }, [useSpreadMode, spreadIndex, flipToSpread, pageIndex, flipToPage])

  // Keyboard navigation
  useEffect(() => {
    const onKey = (e) => {
      if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return
      if (e.key === 'ArrowRight') handleNext()
      else if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [handleNext, handlePrev])

  const canPrev = useSpreadMode ? spreadIndex > 0 : pageIndex > 0
  const canNext = useSpreadMode ? spreadIndex < spreads.length - 1 : pageIndex < totalPages - 1

  const activePage = useSpreadMode
    ? (spreads[spreadIndex].left || spreads[spreadIndex].right)
    : pages[pageIndex]

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return facultyIndex.filter(f => f.searchText.includes(q))
  }, [searchQuery, facultyIndex])

  const progressPct = useSpreadMode
    ? Math.round((spreadIndex / (spreads.length - 1)) * 100)
    : Math.round((pageIndex / (totalPages - 1)) * 100)

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
    touchStartY.current = e.touches[0].clientY
  }

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || touchStartY.current === null) return
    const dx = e.changedTouches[0].clientX - touchStartX.current
    const dy = e.changedTouches[0].clientY - touchStartY.current
    touchStartX.current = null
    touchStartY.current = null
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (dx < 0) handleNext()
      else handlePrev()
    }
  }

  return (
    <div
      ref={stageRef}
      className={`${isFullscreen ? 'fixed inset-0 z-50 overflow-y-auto p-4 sm:p-8' : ''}`}
      style={{ background: isFullscreen ? '#F7F5EE' : 'transparent' }}
    >
      {/* Top Section Intro */}
      {!isFullscreen && (
        <div className="mb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <span className="eyebrow eyebrow-forest mb-1.5 block">
              Interactive Research Compendium · 5 Alphabetical Chapters
            </span>
            <h2 className="text-section" style={{ color: '#20241F' }}>
              Core &amp; Research Flipbook
            </h2>
            <p className="text-body mt-1.5" style={{ color: '#5A5F59', maxWidth: '62ch' }}>
              Flip through faculty research profiles across CTAM, Geotechnical Engineering, Remote Sensing, and Water Resources — compiled in alphabetical order with student project expectations.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <span
              className="text-meta font-semibold px-3 py-1.5 rounded-full"
              style={{ background: '#FFFFFF', border: '1px solid #DDD9CC', color: '#173F35' }}
            >
              5 Sections · 17 Faculty · {totalPages} Pages
            </span>
          </div>
        </div>
      )}

      {/* Chapter Quick-Jump Pills (Alphabetical Order) */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => flipToPage(0)}
          className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
            activePage.chapterNumber === '00' && activePage.kind === 'cover'
              ? 'bg-[#173F35] text-[#F7F5EE] shadow-xs'
              : 'bg-white text-[#5A5F59] border border-[#DDD9CC] hover:border-[#173F35]'
          }`}
        >
          Cover
        </button>
        <button
          type="button"
          onClick={() => flipToPage(1)}
          className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
            activePage.kind === 'toc'
              ? 'bg-[#173F35] text-[#F7F5EE] shadow-xs'
              : 'bg-white text-[#5A5F59] border border-[#DDD9CC] hover:border-[#173F35]'
          }`}
        >
          Index
        </button>
        {flipbookChapters.map(ch => {
          const isCurrent = activePage.chapterNumber === ch.chapterNumber
          return (
            <button
              key={ch.chapterNumber}
              type="button"
              onClick={() => flipToPage(chapterStartPages[ch.chapterNumber] - 1)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full transition-all cursor-pointer ${
                isCurrent
                  ? 'bg-[#173F35] text-[#F7F5EE] shadow-xs'
                  : 'bg-white text-[#5A5F59] border border-[#DDD9CC] hover:border-[#173F35]'
              }`}
            >
              {ch.chapterNumber}. {ch.chapter}
            </button>
          )
        })}
      </div>

      {/* Controls Toolbar */}
      <div
        className="rounded-2xl p-3 sm:p-4 mb-5 flex flex-wrap items-center justify-between gap-3"
        style={{ background: '#FFFFFF', border: '1px solid #DDD9CC', boxShadow: '0 2px 12px rgba(23,63,53,0.04)' }}
      >
        {/* Left: Search */}
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: '#8A8F88' }} />
          <input
            type="search"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Find professor or research topic..."
            className="w-full text-xs sm:text-sm rounded-full pl-8 pr-8 py-1.5 focus:outline-none"
            style={{ background: '#F7F5EE', color: '#20241F', border: '1px solid #DDD9CC' }}
            aria-label="Search flipbook by faculty or topic"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 rounded-full hover:bg-black/5"
              aria-label="Clear search"
            >
              <X size={13} style={{ color: '#8A8F88' }} />
            </button>
          )}
          {searchQuery.trim() && (
            <div
              className="absolute left-0 right-0 top-full mt-1.5 rounded-2xl p-2 shadow-xl z-40 max-h-64 overflow-y-auto"
              style={{ background: '#FFFFFF', border: '1px solid #DDD9CC' }}
            >
              {searchResults.length > 0 ? (
                searchResults.map(res => (
                  <button
                    key={res.pageNumber}
                    type="button"
                    onClick={() => {
                      flipToPage(res.pageIndex)
                      setSearchQuery('')
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[#F7F5EE] flex items-center justify-between gap-2 text-xs transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="font-bold text-[#173F35]">{res.name}</p>
                      <p className="text-[11px] text-[#8A8F88]">{res.chapter}</p>
                    </div>
                    <span className="font-mono text-[11px] text-[#5A5F59]">p.{res.pageNumber}</span>
                  </button>
                ))
              ) : (
                <p className="text-xs text-center py-3 text-[#8A8F88]">No matching faculty profile found.</p>
              )}
            </div>
          )}
        </div>

        {/* Center/Right: View & Typography Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowTocDrawer(v => !v)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            style={{ background: showTocDrawer ? '#173F35' : '#F7F5EE', color: showTocDrawer ? '#F7F5EE' : '#20241F', border: '1px solid #DDD9CC' }}
          >
            <List size={13} />
            Chapters
          </button>

          {/* Font size cycle */}
          <div
            className="inline-flex items-center rounded-full p-0.5"
            style={{ background: '#F7F5EE', border: '1px solid #DDD9CC' }}
            role="group"
            aria-label="Reading text size"
          >
            {[
              { id: 'sm', label: 'A-' },
              { id: 'md', label: 'A' },
              { id: 'lg', label: 'A+' },
            ].map(sz => (
              <button
                key={sz.id}
                type="button"
                onClick={() => setTextScale(sz.id)}
                className="text-[11px] font-bold px-2 py-1 rounded-full transition-colors cursor-pointer"
                style={{
                  background: textScale === sz.id ? '#173F35' : 'transparent',
                  color: textScale === sz.id ? '#F7F5EE' : '#5A5F59',
                }}
              >
                {sz.label}
              </button>
            ))}
          </div>

          {/* Spread vs Single Page toggle (desktop) */}
          {isDesktop && (
            <button
              type="button"
              onClick={() => setPreferSingle(p => !p)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              style={{ background: '#F7F5EE', color: '#20241F', border: '1px solid #DDD9CC' }}
              title={preferSingle ? 'Switch to 2-page book spread' : 'Switch to 1-page reading view'}
            >
              <Type size={13} />
              {preferSingle ? '2-Page Spread' : 'Single Page'}
            </button>
          )}

          <button
            type="button"
            onClick={toggleFullscreen}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full transition-colors cursor-pointer"
            style={{ background: '#F7F5EE', color: '#20241F', border: '1px solid #DDD9CC' }}
            aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen flipbook'}
          >
            {isFullscreen ? <Minimize2 size={13} /> : <Maximize2 size={13} />}
            <span className="hidden sm:inline">{isFullscreen ? 'Exit' : 'Fullscreen'}</span>
          </button>
        </div>
      </div>

      {/* Collapsible Quick Chapter & Faculty Drawer */}
      {showTocDrawer && (
        <div
          className="rounded-2xl p-4 sm:p-5 mb-5"
          style={{ background: '#FFFFFF', border: '1px solid #DDD9CC', boxShadow: '0 8px 24px rgba(23,63,53,0.08)' }}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-sm" style={{ color: '#173F35' }}>
              All 5 Chapters (Alphabetical Order)
            </h3>
            <button
              type="button"
              onClick={() => setShowTocDrawer(false)}
              className="p-1 rounded-full hover:bg-neutral-100"
              aria-label="Close chapters drawer"
            >
              <X size={16} style={{ color: '#8A8F88' }} />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {flipbookChapters.map(ch => {
              const startP = chapterStartPages[ch.chapterNumber]
              return (
                <div key={ch.chapterNumber} className="rounded-xl p-3" style={{ background: '#F7F5EE', border: '1px solid #E8E5DC' }}>
                  <p className="text-xs font-bold mb-2" style={{ color: '#173F35' }}>
                    {ch.chapterNumber}. {ch.chapterFull}
                  </p>
                  <div className="space-y-1">
                    {ch.faculty.map((fac, idx) => {
                      const pNum = startP + idx
                      const active = activePage.pageNumber === pNum
                      return (
                        <button
                          key={fac.name}
                          type="button"
                          onClick={() => flipToPage(pNum - 1)}
                          className="w-full text-left text-xs px-2.5 py-1.5 rounded-lg flex items-center justify-between transition-colors cursor-pointer"
                          style={{
                            background: active ? '#173F35' : '#FFFFFF',
                            color: active ? '#F7F5EE' : '#20241F',
                          }}
                        >
                          <span className="truncate">{fac.name}</span>
                          <span className="font-mono text-[10px] opacity-75">p.{pNum}</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* ── FLIPBOOK STAGE ── */}
      <div
        className="flipbook-stage relative mx-auto"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {useSpreadMode ? (
          /* Desktop 2-Page Open Book Spread */
          (() => {
            const currentSp = spreads[spreadIndex]
            const isClosedCover = currentSp.type === 'cover' || currentSp.type === 'back'

            if (isClosedCover) {
              const singlePage = currentSp.right || currentSp.left
              return (
                <div
                  className={`mx-auto relative transition-all duration-300 ${
                    flipAnim?.mode === 'fade' ? 'opacity-60 scale-[0.985]' : 'opacity-100 scale-100'
                  }`}
                  style={{ maxWidth: 560 }}
                >
                  {/* Simulated book pages thickness edge */}
                  <div
                    className="rounded-3xl p-1.5"
                    style={{
                      background: 'linear-gradient(90deg, #D5D0C3 0%, #EFECE2 60%, #E5E1D3 100%)',
                      boxShadow: '0 26px 50px -14px rgba(23,63,53,0.28)',
                    }}
                  >
                    <div
                      className="rounded-2xl overflow-hidden"
                      style={{ height: 640, border: '1px solid rgba(235,203,99,0.25)' }}
                    >
                      <PageContent
                        page={singlePage}
                        totalPages={totalPages}
                        onJumpToPage={flipToPage}
                        chapterStartPages={chapterStartPages}
                        textScale={textScale}
                        isDesktopSpread
                      />
                    </div>
                  </div>
                </div>
              )
            }

            // Two-page open spread with realistic 3D leaf turn
            let staticLeft = currentSp.left
            let staticRight = currentSp.right
            let leafFront = null
            let leafBack = null

            if (flipAnim?.mode === 'spread') {
              const fromSp = spreads[flipAnim.fromSpread]
              const toSp = spreads[flipAnim.toSpread]
              if (flipAnim.dir === 'next') {
                staticLeft = fromSp.left
                staticRight = toSp.right
                leafFront = fromSp.right
                leafBack = toSp.left
              } else {
                staticLeft = toSp.left
                staticRight = fromSp.right
                leafFront = fromSp.left
                leafBack = toSp.right
              }
            }

            return (
              <div
                className={`relative mx-auto rounded-3xl p-2 sm:p-3 transition-opacity duration-200 ${
                  flipAnim?.mode === 'fade' ? 'opacity-60' : 'opacity-100'
                }`}
                style={{
                  background: '#173F35',
                  boxShadow: '0 28px 60px -15px rgba(23,63,53,0.28), 0 0 0 1px rgba(23,63,53,0.18)',
                }}
              >
                {/* Book page stack edges (left & right) */}
                <div className="relative grid grid-cols-2 rounded-2xl overflow-hidden" style={{ height: 640, background: '#FFFDF8' }}>
                  {/* Left Static Page */}
                  <div className="relative h-full overflow-hidden border-r" style={{ borderColor: '#E5E1D3' }}>
                    {staticLeft && (
                      <PageContent
                        page={staticLeft}
                        totalPages={totalPages}
                        onJumpToPage={flipToPage}
                        chapterStartPages={chapterStartPages}
                        textScale={textScale}
                        isDesktopSpread
                      />
                    )}
                    {/* Spine inner shadow on right edge of left page */}
                    <div
                      className="absolute top-0 bottom-0 right-0 w-10 pointer-events-none"
                      style={{ background: 'linear-gradient(to left, rgba(23,63,53,0.10), transparent)' }}
                    />
                  </div>

                  {/* Right Static Page */}
                  <div className="relative h-full overflow-hidden">
                    {staticRight && (
                      <PageContent
                        page={staticRight}
                        totalPages={totalPages}
                        onJumpToPage={flipToPage}
                        chapterStartPages={chapterStartPages}
                        textScale={textScale}
                        isDesktopSpread
                      />
                    )}
                    {/* Spine inner shadow on left edge of right page */}
                    <div
                      className="absolute top-0 bottom-0 left-0 w-10 pointer-events-none"
                      style={{ background: 'linear-gradient(to right, rgba(23,63,53,0.10), transparent)' }}
                    />
                  </div>

                  {/* Center Spine Crease */}
                  <div
                    className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px pointer-events-none z-20"
                    style={{ background: 'rgba(23,63,53,0.22)' }}
                  />

                  {/* 3D Animated Turning Leaf */}
                  {flipAnim?.mode === 'spread' && (
                    <div
                      className={`flipbook-leaf absolute top-0 bottom-0 w-1/2 z-30 ${
                        flipAnim.dir === 'next' ? 'right-0 animate-flip-next' : 'left-0 animate-flip-prev'
                      }`}
                    >
                      {/* Front of turning leaf */}
                      <div
                        className="flipbook-face absolute inset-0 overflow-hidden"
                        style={{
                          background: '#FFFDF8',
                          boxShadow: 'inset 0 0 24px rgba(23,63,53,0.08)',
                        }}
                      >
                        {leafFront && (
                          <PageContent
                            page={leafFront}
                            totalPages={totalPages}
                            onJumpToPage={flipToPage}
                            chapterStartPages={chapterStartPages}
                            textScale={textScale}
                            isDesktopSpread
                          />
                        )}
                      </div>

                      {/* Back of turning leaf */}
                      <div
                        className="flipbook-face flipbook-face-back absolute inset-0 overflow-hidden"
                        style={{
                          background: '#FFFDF8',
                          boxShadow: 'inset 0 0 24px rgba(23,63,53,0.08)',
                        }}
                      >
                        {leafBack && (
                          <PageContent
                            page={leafBack}
                            totalPages={totalPages}
                            onJumpToPage={flipToPage}
                            chapterStartPages={chapterStartPages}
                            textScale={textScale}
                            isDesktopSpread
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })()
        ) : (
          /* Single-Page Flipbook (Mobile / Tablet / Single-Page Toggle) */
          (() => {
            let animClass = ''
            if (flipAnim?.mode === 'single') {
              if (flipAnim.phase === 'out') {
                animClass = flipAnim.dir === 'next' ? 'animate-single-out-next' : 'animate-single-out-prev'
              } else {
                animClass = flipAnim.dir === 'next' ? 'animate-single-in-next' : 'animate-single-in-prev'
              }
            }
            return (
              <div className="mx-auto max-w-2xl">
                <div
                  className={`flipbook-leaf rounded-3xl overflow-hidden relative min-h-[520px] ${animClass}`}
                  style={{
                    background: '#FFFDF8',
                    border: '1px solid #DDD9CC',
                    boxShadow: '0 20px 44px -12px rgba(23,63,53,0.16)',
                  }}
                >
                  {/* Subtle binding edge on left */}
                  <div
                    className="absolute left-0 top-0 bottom-0 w-2.5 pointer-events-none z-10"
                    style={{ background: 'linear-gradient(to right, rgba(23,63,53,0.12), transparent)' }}
                  />
                  <PageContent
                    page={pages[pageIndex]}
                    totalPages={totalPages}
                    onJumpToPage={flipToPage}
                    chapterStartPages={chapterStartPages}
                    textScale={textScale}
                    isDesktopSpread={false}
                  />
                </div>
                <p className="text-center text-[11px] mt-2 lg:hidden" style={{ color: '#8A8F88' }}>
                  Tip: Swipe left or right, or use the buttons below to turn pages.
                </p>
              </div>
            )
          })()
        )}
      </div>

      {/* Bottom Navigation & Progress Scrubber */}
      <div
        className="mt-5 rounded-2xl p-3.5 sm:p-4 flex flex-col sm:flex-row items-center justify-between gap-4"
        style={{ background: '#FFFFFF', border: '1px solid #DDD9CC' }}
      >
        <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-start">
          <button
            type="button"
            onClick={handlePrev}
            disabled={!canPrev || Boolean(flipAnim)}
            className="btn-outline py-2 px-4 text-xs sm:text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
          >
            <ChevronLeft size={15} />
            Previous
          </button>

          <div className="text-center px-2">
            <p className="text-xs font-bold" style={{ color: '#173F35' }}>
              {useSpreadMode
                ? spreads[spreadIndex].type === 'cover'
                  ? 'Front Cover'
                  : spreads[spreadIndex].type === 'back'
                    ? 'Back Cover'
                    : `Pages ${spreads[spreadIndex].left.pageNumber}–${spreads[spreadIndex].right.pageNumber} of ${totalPages}`
                : `Page ${pageIndex + 1} of ${totalPages}`}
            </p>
            <p className="text-[11px]" style={{ color: '#8A8F88' }}>
              {activePage.chapterNumber === '00' || activePage.chapterNumber === 'End'
                ? activePage.title
                : `${activePage.chapterNumber}. ${activePage.chapterLabel}`}
            </p>
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={!canNext || Boolean(flipAnim)}
            className="btn-primary py-2 px-4 text-xs sm:text-sm disabled:opacity-40 disabled:cursor-not-allowed disabled:transform-none"
          >
            Next
            <ChevronRight size={15} />
          </button>
        </div>

        {/* Interactive Progress Bar + Page Scrubber */}
        <div className="flex items-center gap-3 w-full sm:max-w-xs">
          <input
            type="range"
            min={0}
            max={totalPages - 1}
            value={pageIndex}
            onChange={(e) => flipToPage(Number(e.target.value))}
            className="w-full accent-[#173F35] cursor-pointer"
            aria-label="Jump to flipbook page"
          />
          <span className="text-xs font-mono font-bold w-10 text-right shrink-0" style={{ color: '#173F35' }}>
            {progressPct}%
          </span>
        </div>
      </div>
    </div>
  )
}
