/**
 * ExperienceBlogPage - dedicated full-page view for a single internship, placement, or semester exchange blog.
 * Accessed via /opportunities/blog/:id
 */

import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft, User, Briefcase, Building2 } from 'lucide-react'
import { experienceBlogs } from '../data/experienceBlogsData'

const typeMeta = {
  internship: { label: 'Internship Blog', tab: 0, bg: 'rgba(23,63,53,0.1)', text: '#173F35' },
  placement:  { label: 'Placement Blog',  tab: 1, bg: 'rgba(37,99,235,0.1)', text: '#1d4ed8' },
  semex:      { label: 'Semester Exchange', tab: 2, bg: 'rgba(217,119,6,0.12)', text: '#b45309' },
}

function renderInline(text) {
  const cleaned = text.replace(/\\&/g, '&').replace(/\\\|/g, '|')
  const parts = cleaned.split(/(\*\*[^*]+\*\*)/g)
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} style={{ color: '#20241F' }}>{part.slice(2, -2)}</strong>
    }
    return part
  })
}

function BlogContent({ content }) {
  const lines = content.split('\n')
  const elements = []
  let listItems = []

  const flushList = (keyPrefix) => {
    if (listItems.length > 0) {
      elements.push(
        <ul key={`${keyPrefix}-ul`} className="list-disc pl-6 space-y-1.5 my-3" style={{ color: '#3A3F39' }}>
          {listItems.map((item, idx) => (
            <li key={idx} className="leading-relaxed">{renderInline(item)}</li>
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
      elements.push(<hr key={`hr-${idx}`} className="my-6" style={{ borderColor: '#E8E5DC' }} />)
      return
    }
    if (line.startsWith('### ')) {
      flushList(`line-${idx}`)
      elements.push(
        <h3 key={`h3-${idx}`} className="font-bold text-lg mt-6 mb-2" style={{ color: '#173F35' }}>
          {renderInline(line.slice(4))}
        </h3>
      )
      return
    }
    if (line.startsWith('## ')) {
      flushList(`line-${idx}`)
      elements.push(
        <h2 key={`h2-${idx}`} className="font-bold text-xl mt-7 mb-2.5" style={{ color: '#173F35' }}>
          {renderInline(line.slice(3))}
        </h2>
      )
      return
    }
    if (line.startsWith('# ')) {
      flushList(`line-${idx}`)
      elements.push(
        <h2 key={`h1-${idx}`} className="font-bold text-xl mt-7 mb-2.5" style={{ color: '#173F35' }}>
          {renderInline(line.slice(2))}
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
      <p key={`p-${idx}`} className="leading-relaxed mb-3.5" style={{ color: '#3A3F39', fontSize: '1.02rem' }}>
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
    window.scrollTo(0, 0)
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

  return (
    <div id="main-content" style={{ background: '#F7F5EE', minHeight: '100vh', paddingTop: 64 }}>
      <div className="sticky z-20" style={{ top: 64, background: 'rgba(247,245,238,0.97)', backdropFilter: 'blur(12px)', borderBottom: '1px solid #E8E5DC' }}>
        <div className="container-main py-3 flex items-center gap-3">
          <Link to={`/opportunities?tab=${meta.tab}`} className="inline-flex items-center gap-1.5 text-small font-semibold hover:underline" style={{ color: '#173F35' }}>
            <ArrowLeft size={15} /> All {meta.label}s
          </Link>
          <span style={{ color: '#DDD9CC' }}>&rsaquo;</span>
          <span className="text-small font-semibold truncate" style={{ color: '#20241F' }}>{blog.company}</span>
        </div>
      </div>

      <div className="container-main" style={{ maxWidth: 820, paddingTop: '2.5rem', paddingBottom: '4rem' }}>
        <div className="mb-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-meta font-semibold px-2.5 py-1 rounded-full" style={{ background: meta.bg, color: meta.text }}>
              {meta.label}
            </span>
          </div>
          <h1 className="font-bold mb-3" style={{ color: '#20241F', lineHeight: 1.2, fontSize: 'clamp(1.5rem, 4vw, 2.25rem)' }}>
            {blog.title}
          </h1>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-small" style={{ color: '#5A5F59' }}>
            <span className="inline-flex items-center gap-1.5"><User size={14} style={{ color: '#173F35' }} /> <strong>{blog.author}</strong></span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5"><Building2 size={14} style={{ color: '#173F35' }} /> {blog.company}</span>
            <span>·</span>
            <span className="inline-flex items-center gap-1.5"><Briefcase size={14} style={{ color: '#173F35' }} /> {blog.role}</span>
          </div>
        </div>

        <hr style={{ borderColor: '#E8E5DC', marginBottom: '1.75rem' }} />

        <div className="rounded-2xl p-6 sm:p-8" style={{ background: '#FFFFFF', border: '1px solid #DDD9CC' }}>
          <BlogContent content={blog.content} />
        </div>
      </div>
    </div>
  )
}
