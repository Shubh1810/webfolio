'use client'

import { useEffect, useRef } from 'react'
import Lenis from 'lenis'

const TEXT_PRIMARY   = 'rgba(216, 210, 196, 0.95)'
const TEXT_SECONDARY = 'rgba(216, 210, 196, 0.68)'
const TEXT_DIM       = 'rgba(216, 210, 196, 0.48)'

const projects = [
  {
    name: 'TenderPost',
    year: '2024–25',
    role: 'AI SaaS',
    desc: 'AI-powered procurement intelligence platform. Automates tender discovery and bid qualification for enterprise clients using multi-agent pipelines.',
  },
  {
    name: 'Knox AI',
    year: '2024',
    role: 'Mobile App',
    desc: 'Autonomous AI agent for mobile workflows. Real-time task orchestration across iOS with on-device intelligence and adaptive memory.',
  },
]

const skills = [
  'Autonomous Agent Engineering',
  'LLM Infrastructure & Inference',
  'AI Monetization & SaaS',
  'Full-Stack Development',
  'Multi-Agent Orchestration',
]

export default function Portfolio() {
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    lenisRef.current = new Lenis({
      duration: 1.2,
      easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 2,
      infinite: false,
      autoRaf: true,
    })
    return () => { lenisRef.current?.destroy() }
  }, [])

  return (
    <div style={{ minHeight: '100vh' }}>

      {/* ══ HOME / HERO ══════════════════════════════════════════ */}
      <section
        id="home"
        style={{
          minHeight: '100vh',
          display: 'grid',
          gridTemplateRows: '1fr auto',
          padding: '0 40px 0 20px',
        }}
      >
        {/* Upper: name left + about right */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            alignItems: 'flex-start',
            paddingTop: '140px',
          }}
        >
          {/* Name */}
          <div style={{ marginLeft: '-28px' }}>
            <h1
              className="josefin"
              style={{
                fontSize: 'clamp(4rem, 8vw, 8rem)',
                lineHeight: 0.92,
                color: TEXT_PRIMARY,
                margin: 0,
                padding: 0,
              }}
            >
              SHUBH SHETH
            </h1>
            <p
              style={{
                fontSize: '17px',
                color: 'rgba(216, 210, 196, 0.84)',
                marginTop: '24px',
                letterSpacing: '0.04em',
                fontWeight: 400,
              }}
            >
              AI Engineer / Builder
            </p>

            <div style={{ marginTop: '250px' }}>
              <p style={{ fontSize: '13px', color: TEXT_DIM, lineHeight: 1.35, margin: 0 }}>
                For business inquiries, email me at
              </p>
              <a
                href="mailto:shethshubh@gmail.com"
                style={{
                  fontSize: '13px',
                  color: TEXT_SECONDARY,
                  textDecoration: 'none',
                  transition: 'color 0.25s ease',
                  display: 'inline-block',
                }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = TEXT_PRIMARY)}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = TEXT_SECONDARY)}
              >
                shethshubh@gmail.com
              </a>
            </div>
          </div>

          {/* About Me — right column */}
          <div style={{ paddingLeft: '40px', paddingTop: '260px' }}>
            <p
              style={{
                fontSize: '15px',
                letterSpacing: '0.18em',
                color: TEXT_SECONDARY,
                marginBottom: '0',
                fontWeight: 400,
              }}
            >
              ABOUT ME
            </p>
            <div className="section-rule" />
            <p
              style={{
                fontSize: '13.5px',
                color: TEXT_SECONDARY,
                lineHeight: 1.85,
                maxWidth: '380px',
              }}
            >
              I&apos;m an AI engineer monetizing autonomous agents into enterprise revenue.
              I specialize in multi-agent architectures, LLM infrastructure, and turning
              cutting-edge AI systems into scalable products.
            </p>
            <p
              style={{
                fontSize: '13.5px',
                color: TEXT_DIM,
                lineHeight: 1.85,
                maxWidth: '380px',
                marginTop: '14px',
              }}
            >
              Pursuing a B.S. in Computer Science at Penn State. Based in San Francisco.
              Obsessed with the gap between AI capability and commercial reality.
            </p>
          </div>
        </div>

        <div />
      </section>

      {/* ══ WORKS ════════════════════════════════════════════════ */}
      <section
        id="projects"
        style={{ padding: '100px 60px', minHeight: '100vh' }}
      >
        {/* Section header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '70px' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.18em', color: TEXT_SECONDARY, margin: 0 }}>
            WORKS
          </p>
          <div style={{ flex: 1, height: '1px', background: 'rgba(216,210,196,0.15)' }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
          {projects.map(({ name, year, role, desc }, i) => (
            <div
              key={i}
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                alignItems: 'start',
                padding: '48px 0',
                borderBottom: '1px solid rgba(216,210,196,0.08)',
                transition: 'border-color 0.3s ease',
                gap: '60px',
              }}
              onMouseEnter={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(216,210,196,0.2)')}
              onMouseLeave={e => ((e.currentTarget as HTMLElement).style.borderColor = 'rgba(216,210,196,0.08)')}
            >
              <div>
                <h2
                  className="josefin"
                  style={{
                    fontSize: 'clamp(2.5rem, 5vw, 5rem)',
                    color: TEXT_PRIMARY,
                    margin: 0,
                    lineHeight: 1,
                    letterSpacing: '0.04em',
                  }}
                >
                  {name}
                </h2>
                <div style={{ display: 'flex', gap: '16px', marginTop: '16px' }}>
                  <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: TEXT_DIM }}>{role}</span>
                  <span style={{ fontSize: '11px', color: TEXT_DIM, opacity: 0.5 }}>·</span>
                  <span style={{ fontSize: '11px', letterSpacing: '0.14em', color: TEXT_DIM }}>{year}</span>
                </div>
              </div>
              <p
                style={{
                  fontSize: '13.5px',
                  color: TEXT_SECONDARY,
                  lineHeight: 1.8,
                  margin: 0,
                  paddingTop: '8px',
                }}
              >
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ══ GALLERY / EXPERIENCE ═════════════════════════════════ */}
      <section
        id="experience"
        style={{ padding: '100px 60px', minHeight: '80vh' }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '70px' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.18em', color: TEXT_SECONDARY, margin: 0 }}>
            GALLERY
          </p>
          <div style={{ flex: 1, height: '1px', background: 'rgba(216,210,196,0.15)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
          {/* Skills */}
          <div>
            <p style={{ fontSize: '11px', letterSpacing: '0.15em', color: TEXT_DIM, marginBottom: '28px' }}>
              CAPABILITIES
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {skills.map((s, i) => (
                <div
                  key={i}
                  style={{
                    padding: '16px 0',
                    borderBottom: '1px solid rgba(216,210,196,0.07)',
                    fontSize: '13.5px',
                    color: TEXT_SECONDARY,
                    letterSpacing: '0.02em',
                    transition: 'color 0.25s ease',
                  }}
                  onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = TEXT_PRIMARY)}
                  onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = TEXT_SECONDARY)}
                >
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <p style={{ fontSize: '11px', letterSpacing: '0.15em', color: TEXT_DIM, marginBottom: '28px' }}>
              EDUCATION
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              {[
                {
                  degree: 'B.S. Computer Science',
                  school: 'Penn State University',
                  note: 'Distributed systems, AI infrastructure, autonomous agents.',
                },
                {
                  degree: 'A.S. Computer Science',
                  school: 'Foothill College',
                  note: 'Systems programming, machine learning, software engineering.',
                },
              ].map(({ degree, school, note }) => (
                <div key={school}>
                  <p style={{ fontSize: '13.5px', color: TEXT_PRIMARY, margin: 0, fontWeight: 300 }}>{degree}</p>
                  <p style={{ fontSize: '12px', color: TEXT_DIM, margin: '5px 0 10px', letterSpacing: '0.06em' }}>{school}</p>
                  <p style={{ fontSize: '13px', color: TEXT_SECONDARY, lineHeight: 1.7, margin: 0 }}>{note}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ══ CONTACT ══════════════════════════════════════════════ */}
      <section
        id="contact"
        style={{
          padding: '100px 60px 80px',
          borderTop: '1px solid rgba(216,210,196,0.08)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '70px' }}>
          <p style={{ fontSize: '11px', letterSpacing: '0.18em', color: TEXT_SECONDARY, margin: 0 }}>
            CONTACT
          </p>
          <div style={{ flex: 1, height: '1px', background: 'rgba(216,210,196,0.15)' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px' }}>
          {/* Left info */}
          <div>
            <p style={{ fontSize: '13.5px', color: TEXT_SECONDARY, lineHeight: 1.8, maxWidth: '320px' }}>
              Available for projects, consulting, and interesting conversations.
              Reach out directly.
            </p>
            <div style={{ marginTop: '32px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <a
                href="mailto:shethshubh@gmail.com"
                style={{ fontSize: '13px', color: TEXT_SECONDARY, textDecoration: 'none', transition: 'color 0.25s ease' }}
                onMouseEnter={e => ((e.currentTarget as HTMLElement).style.color = TEXT_PRIMARY)}
                onMouseLeave={e => ((e.currentTarget as HTMLElement).style.color = TEXT_SECONDARY)}
              >
                shethshubh@gmail.com
              </a>
              <span style={{ fontSize: '13px', color: TEXT_DIM }}>San Francisco, CA</span>
            </div>
          </div>

          {/* Right form */}
          <form style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
              {['Name', 'Email'].map(ph => (
                <input
                  key={ph}
                  type={ph === 'Email' ? 'email' : 'text'}
                  placeholder={ph}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    borderBottom: '1px solid rgba(216,210,196,0.2)',
                    color: TEXT_PRIMARY,
                    padding: '10px 0',
                    fontSize: '13px',
                    letterSpacing: '0.03em',
                    outline: 'none',
                    fontFamily: 'inherit',
                    width: '100%',
                    transition: 'border-color 0.3s ease',
                  }}
                  onFocus={e => ((e.target as HTMLElement).style.borderColor = 'rgba(216,210,196,0.55)')}
                  onBlur={e => ((e.target as HTMLElement).style.borderColor = 'rgba(216,210,196,0.2)')}
                />
              ))}
            </div>
            <textarea
              rows={4}
              placeholder="Message"
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: '1px solid rgba(216,210,196,0.2)',
                color: TEXT_PRIMARY,
                padding: '10px 0',
                fontSize: '13px',
                letterSpacing: '0.03em',
                outline: 'none',
                resize: 'none',
                fontFamily: 'inherit',
                width: '100%',
                transition: 'border-color 0.3s ease',
              }}
              onFocus={e => ((e.target as HTMLElement).style.borderColor = 'rgba(216,210,196,0.55)')}
              onBlur={e => ((e.target as HTMLElement).style.borderColor = 'rgba(216,210,196,0.2)')}
            />
            <div>
              <button
                type="submit"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(216,210,196,0.3)',
                  color: TEXT_SECONDARY,
                  padding: '12px 36px',
                  fontSize: '11px',
                  letterSpacing: '0.18em',
                  fontFamily: 'inherit',
                  transition: 'all 0.25s ease',
                }}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'rgba(216,210,196,0.08)'
                  el.style.borderColor = 'rgba(216,210,196,0.6)'
                  el.style.color = TEXT_PRIMARY
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement
                  el.style.background = 'transparent'
                  el.style.borderColor = 'rgba(216,210,196,0.3)'
                  el.style.color = TEXT_SECONDARY
                }}
              >
                SEND
              </button>
            </div>
          </form>
        </div>

        {/* Footer */}
        <p
          style={{
            marginTop: '80px',
            fontSize: '12px',
            color: TEXT_DIM,
            letterSpacing: '0.06em',
          }}
        >
          © Shubh Sheth
        </p>
      </section>

    </div>
  )
}
