/**
 * ExperienceBlogPage - dedicated full-page view for a single internship, placement, or semester exchange blog.
 * Accessed via /opportunities/blog/:id
 */

import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, Briefcase, Building2, Clock, Sparkles } from 'lucide-react'
import { experienceBlogs } from '../data/experienceBlogsData'

const typeMeta = {
  internship: {
    label: 'Internship Blog',
    pluralLabel: 'Internship Blogs',
    tab: 0,
    bg: 'rgba(23,63,53,0.1)',
    text: '#173F35',
    accent: '#173F35',
    heroBg: 'linear-gradient(135deg, #173F35 0%, #1E5246 60%, #23594B 100%)',
  },
  placement: {
    label: 'Placement Blog',
    pluralLabel: 'Placement Blogs',
    tab: 1,
    bg: 'rgba(23,63,53,0.1)',
    text: '#173F35',
    accent: '#173F35',
    heroBg: 'linear-gradient(135deg, #173F35 0%, #1E5246 60%, #23594B 100%)',
  },
  semex: {
    label: 'Semester Exchange',
    pluralLabel: 'Semester Exchanges',
    tab: 2,
    bg: 'rgba(235,203,99,0.25)',
    text: '#7c5e10',
    accent: '#173F35',
    heroBg: 'linear-gradient(135deg, #173F35 0%, #1E5246 60%, #23594B 100%)',
  },
}

function renderInline(text) {
  const cleaned = text.replace(/\\([&|*+!.~()[\]])/g, '$1')
  const parts = cleaned.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: '#20241F', fontWeight: 700 }}>{part.slice(2, -2)}</strong>
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return <em key={i} style={{ color: '#5A5F59' }}>{part.slice(1, -1)}</em>
    }
    return part
  })
}

function isPlainSectionHeading(line) {
  if (line.length > 52 || line.length < 4) return false
  if (line.endsWith('.') || line.endsWith('?') || line.endsWith('!') || line.endsWith(':')) return false
  if (line.startsWith('*') || line.startsWith('-') || line.startsWith('#')) return false
  const words = line.split(/\s+/)
  if (words.length > 6) return false
  return /^[A-Z]/.test(line)
}

function isQuestionLine(line) {
  const plain = line.replace(/\*\*/g, '').replace(/^#+\s*/, '').trim()
  if (plain.startsWith('Q:') || plain.startsWith('Q.')) return true
  if (plain.endsWith('?') && plain.length <= 160 && !plain.includes('. ')) return true
  return false
}

function BlogContent({ content, accent }) {
  const lines = content.split('\n')
  const elements = []
  let listItems = []

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-ul`} className="space-y-2 my-4 pl-1">
          {listItems.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5 leading-relaxed" style={{ color: '#3A3F39', fontSize: '1.01rem' }}>
              <span className="w-1.5 h-1.5 rounded-full mt-2.5 shrink-0" style={{ background: accent || '#173F35' }} />
              <span>{renderInline(item)}</span>
            </li>
          ))}
        </ul>
      )
      listItems = []
    }
  }

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim()
    if (!line) {
      flushList(`line-${idx}`)
      return
    }
    if (line === '---') {
      flushList(`line-${idx}`)
      elements.push(<hr key={`hr-${idx}`} className="my-7" style={{ borderColor: '#E8E5DC' }} />)
      return
    }
    if (isQuestionLine(line)) {
      flushList(`line-${idx}`)
      const qText = line.replace(/^#+\s*/, '')
      elements.push(
        <div
          key={`q-${idx}`}
          className="mt-7 mb-3 px-4 py-3 rounded-xl font-semibold"
          style={{
            background: 'rgba(23,63,53,0.04)',
            borderLeft: `3px solid ${accent || '#173F35'}`,
            color: '#173F35',
            fontSize: '1.05rem',
            lineHeight: 1.45,
          }}
        >
          {renderInline(qText)}
        </div>
      )
      return
    }
    if (line.startsWith('### ')) {
      flushList(`line-${idx}`)
      elements.push(
        <h3 key={`h3-${idx}`} className="font-bold text-lg mt-7 mb-2.5 pl-3.5" style={{ color: '#173F35', borderLeft: '3px solid #EBCB63' }}>
          {renderInline(line.slice(4))}
        </h3>
      )
      return
    }
    if (line.startsWith('## ') || line.startsWith('# ')) {
      flushList(`line-${idx}`)
      const text = line.replace(/^#+\s*/, '')
      elements.push(
        <h2 key={`h2-${idx}`} className="font-bold text-xl mt-8 mb-3 pb-2" style={{ color: '#173F35', borderBottom: '1px solid #F0EDE3' }}>
          {renderInline(text)}
        </h2>
      )
      return
    }
    if (isPlainSectionHeading(line)) {
      flushList(`line-${idx}`)
      elements.push(
        <h2 key={`sh-${idx}`} className="font-bold text-xl mt-8 mb-3 pb-2" style={{ color: '#173F35', borderBottom: '1px solid #F0EDE3' }}>
          {renderInline(line)}
        </h2>
      )
      return
    }
    if (line.startsWith('* ') || line.startsWith('- ')) {
      listItems.push(line.slice(2))
      return
    }
    flushList(`line-${idx}`)
    elements.push(
      <p key={`p-${idx}`} className="leading-relaxed mb-4" style={{ color: '#3A3F39', fontSize: '1.03rem' }}>
        {renderInline(line)}
      </p>
    )
  })
  flushList('end')

  return <div>{elements}</div>
}

export default function ExperienceBlogPage() {
  const { id } = useParams()
  const blog = experienceBlogs.find(b => b.id === id)

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [id])

  if (!blog) {
    return (
      <div id="main-content" style={{ background: '#F7F5EE', minHeight: '100vh', paddingTop: 64 }} className="flex items-center justify-center">
        <div className="text-center p-10">
          <p className="font-bold text-xl mb-2" style={{ color: '#20241F' }}>Blog not found</p>
          <Link to="/opportunities" className="btn-primary inline-flex items-center gap-2 mt-4">
            <ArrowLeft size={16} /> Back to Experiences
          </Link>
        </div>
      </div>
    )
  }

  const meta = typeMeta[blog.type] || typeMeta.internship
  const wordCount = blog.content.split(/\s+/).filter(Boolean).length
  const readMins = Math.max(1, Math.round(wordCount / 200))

  return (
    <div id="main-content" style={{ background: '#F7F5EE', minHeight: '100vh', paddingTop: 64 }}>
      <div style={{ background: '#F7F5EE', borderBottom: '1px solid #E8E5DC' }}>
        <div className="container-main py-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link to={`/opportunities?tab=${meta.tab}`} className="inline-flex items-center gap-1.5 text-small font-semibold hover:underline shrink-0" style={{ color: '#173F35' }}>
              <ArrowLeft size={15} /> All {meta.pluralLabel}
            </Link>
            <span style={{ color: '#DDD9CC' }}>&rsaquo;</span>
            <span className="text-small font-semibold truncate" style={{ color: '#20241F' }}>{blog.company}</span>
          </div>
          <span className="text-meta inline-flex items-center gap-1 shrink-0" style={{ color: '#8A8F88' }}>
            <Clock size={13} /> {readMins} min read
          </span>
        </div>
      </div>

      {/* Hero Header */}
      <div style={{ background: meta.heroBg, color: '#F7F5EE' }}>
        <div className="container-main" style={{ maxWidth: 820, paddingTop: '2.5rem', paddingBottom: '2.5rem' }}>
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-meta font-bold px-3 py-1 rounded-full inline-flex items-center gap-1.5" style={{ background: 'rgba(255,255,255,0.16)', color: '#F7F5EE' }}>
              <Sparkles size={12} /> {meta.label}
            </span>
          </div>
          <h1 className="font-bold mb-4" style={{ color: '#F7F5EE', lineHeight: 1.2, fontSize: 'clamp(1.6rem, 4vw, 2.35rem)' }}>
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-3 text-small" style={{ color: 'rgba(247,245,238,0.88)' }}>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }}>
              <User size={13} /> <strong>{blog.author}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }}>
              <Building2 size={13} /> {blog.company}
            </span>
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full" style={{ background: 'rgba(255,255,255,0.12)' }}>
              <Briefcase size={13} /> {blog.role}
            </span>
          </div>
        </div>
      </div>

      <div className="container-main" style={{ maxWidth: 820, paddingTop: '2rem', paddingBottom: '4rem' }}>
        <div className="rounded-2xl p-6 sm:p-10 shadow-xs" style={{ background: '#FFFFFF', border: '1px solid #DDD9CC', borderTop: `4px solid ${meta.accent}` }}>
          <BlogContent content={blog.content} accent={meta.accent} />
        </div>

        <div className="mt-8 flex items-center justify-between rounded-2xl p-5" style={{ background: '#FFFFFF', border: '1px solid #DDD9CC' }}>
          <span className="text-small" style={{ color: '#5A5F59' }}>
            Explore more student experiences
          </span>
          <Link to={`/opportunities?tab=${meta.tab}`} className="btn-primary inline-flex items-center gap-2 text-small">
            <ArrowLeft size={14} /> Back to {meta.pluralLabel}
          </Link>
        </div>
      </div>
    </div>
  )
}
