import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Services', href: '#services' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact', href: '#contact' },
]

const heroTags = ['SEO', 'Meta Ads', 'Google Ads', 'WordPress']

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '9', label: 'Core Services' },
  { value: '5', label: 'Tool Areas' },
  { value: '100%', label: 'Practical Focus' },
]

const skillGroups = [
  { title: 'SEO', items: ['Keyword Research', 'On-Page SEO', 'Technical SEO', 'Content Optimization', 'Google Search Console'] },
  { title: 'Paid Advertising', items: ['Meta Ads Manager', 'Google Ads', 'Lead Generation', 'Audience Targeting', 'Campaign Optimization'] },
  { title: 'Social Media', items: ['Social Media Strategy', 'Content Planning', 'Meta Business Suite', 'Audience Engagement', 'Creative Direction'] },
  { title: 'Website', items: ['WordPress', 'Elementor', 'Responsive Layouts', 'Landing Pages', 'Basic Website SEO'] },
  { title: 'Analytics & Tracking', items: ['Google Analytics', 'Google Tag Manager', 'Performance Monitoring', 'PageSpeed Insights', 'Reporting'] },
  { title: 'Design & Content', items: ['Canva', 'Figma', 'Ad Creatives', 'Social Media Creatives', 'Content Marketing'] },
]

const services = [
  {
    num: '01',
    icon: 'seo',
    accent: 'blue',
    title: 'SEO Search Engine Optimization',
    desc: 'Improve Google search rankings, increase organic traffic, and strengthen your website visibility with a clear, long-term SEO strategy.',
    points: ['On-Page SEO', 'Off-Page SEO', 'Technical SEO', 'Keyword Research', 'Local SEO', 'Competitor Analysis', 'Website SEO Audit'],
  },
  {
    num: '02',
    icon: 'social',
    accent: 'purple',
    title: 'Social Media Marketing (SMM)',
    desc: 'Build brand awareness, grow your social media presence, and connect with the right audience through consistent, meaningful content.',
    points: ['Instagram Marketing', 'Facebook Marketing', 'LinkedIn Marketing', 'Social Media Management', 'Content Planning', 'Post Scheduling', 'Audience Engagement'],
  },
  {
    num: '03',
    icon: 'ads',
    accent: 'indigo',
    title: 'Social Media Paid Advertising',
    desc: 'Reach potential customers and generate quality leads through targeted paid campaigns built for performance and ROI.',
    points: ['Facebook Ads', 'Instagram Ads', 'Meta Ads Campaign Setup', 'Lead Generation Campaigns', 'Audience Targeting', 'Retargeting Ads', 'Campaign Optimization'],
  },
  {
    num: '04',
    icon: 'design',
    accent: 'violet',
    title: 'Graphic Design & Content Creation',
    desc: 'Create eye-catching visuals and engaging content that strengthen your brand identity and make your marketing stand out.',
    points: ['Social Media Posters', 'Instagram Creatives', 'Promotional Banners', 'Carousel Designs', 'Marketing Creatives', 'Content Planning', 'Reels Content Ideas'],
  },
  {
    num: '05',
    icon: 'web',
    accent: 'cyan',
    title: 'Website Development & Optimization',
    desc: 'Build professional, responsive, and user-friendly websites designed to convert visitors into customers and support growth.',
    points: ['WordPress Website Development', 'Elementor Website Design', 'Business Websites', 'Landing Page Development', 'Website Redesign', 'Website Speed Optimization', 'Mobile Responsive Design'],
  },
  {
    num: '06',
    icon: 'video',
    accent: 'rose',
    title: 'Video Editing',
    desc: 'Create engaging, professional video content for social media and business promotions that captures attention and drives action.',
    points: ['Instagram Reels Editing', 'YouTube Shorts Editing', 'Promotional Videos', 'Business Advertisement Videos', 'Text Animations', 'Transitions & Effects', 'Social Media Video Content'],
  },
]

const achievements = [
  { title: '2+ Years of Hands-on Practice', text: 'Built practical experience across SEO, paid ads, social media, and website projects through real-time work.' },
  { title: 'Real-time Campaign Work', text: 'Worked on lead generation, social media promotion, and digital marketing execution for business-focused use cases.' },
  { title: 'Website + Marketing Skill Set', text: 'Combined WordPress website development with marketing strategy to support both presence and performance.' },
  { title: 'Continuous Learning Mindset', text: 'Actively improving skills across SEO, ads, analytics, and content to deliver better digital outcomes.' },
]

const contactDetails = [
  { label: 'Email', value: 'dhanapaldigital2024@gmail.com', href: 'mailto:dhanapaldigital2024@gmail.com' },
  { label: 'Phone', value: '+91 9150545744', href: 'tel:+919150545744' },
  { label: 'LinkedIn', value: 'linkedin.com/in/dhanapal2079', href: 'https://linkedin.com/in/dhanapal2079', external: true },
  { label: 'Location', value: 'Chennai, Tamil Nadu, India', href: 'https://www.google.com/maps/search/?api=1&query=Chennai%2C%20Tamil%20Nadu%2C%20India', external: true },
]

function Icon({ name }) {
  const common = { width: 18, height: 18, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '1.8', strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }
  const paths = {
    arrow: <><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></>,
    upRight: <><path d="M7 17 17 7" /><path d="M7 7h10v10" /></>,
    download: <><path d="M12 3v12" /><path d="m7 11 5 5 5-5" /><path d="M5 19h14" /></>,
    mail: <><path d="M4 6h16v12H4z" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></>,
    phone: <><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12.81 19.79 19.79 0 0 1 1.08 4.16 2 2 0 0 1 3.06 2h3a2 2 0 0 1 2 1.72c.13 1 .37 2 .72 2.92a2 2 0 0 1-.45 2.11L7.09 10a16 16 0 0 0 6.91 6.91l1.27-1.27a2 2 0 0 1 2.11-.45c.94.35 1.92.59 2.92.72A2 2 0 0 1 22 17.92Z" /></>,
    linkedin: <><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6Z" /><rect x="2" y="9" width="4" height="12" /><circle cx="4" cy="4" r="2" /></>,
    whatsapp: <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />,
    pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>,
    check: <path d="m5 12 4 4 10-10" />,
    seo: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /><path d="M11 8v6" /><path d="M8 11h6" /></>,
    social: <><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.59 13.51 6.83 3.98" /><path d="m15.41 6.51-6.82 3.98" /></>,
    ads: <><path d="m3 11 18-6v14L3 13v-2Z" /><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" /></>,
    design: <><path d="M12 20h9" /><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" /></>,
    web: <><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8" /><path d="M12 17v4" /><path d="m9 9 2 2-2 2" /><path d="m15 9-2 2 2 2" /></>,
    video: <><path d="m22 8-6 4 6 4V8Z" /><rect x="2" y="6" width="14" height="12" rx="2" /></>,
  }
  return <svg {...common}>{paths[name] || null}</svg>
}

function SectionHead({ eyebrow, title, text, align = 'left' }) {
  return (
    <div className={`section-head ${align === 'center' ? 'center' : ''}`}>
      <p className="eyebrow"><span className="eyebrow-line" />{eyebrow}</p>
      <h2>{title}</h2>
      {text ? <p className="section-text">{text}</p> : null}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [expandedService, setExpandedService] = useState('01')
  const [theme, setTheme] = useState('dark')
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' })
  const [formStatus, setFormStatus] = useState('')

  useEffect(() => {
    const onScroll = () => {
      const header = document.querySelector('.site-header')
      if (header) header.classList.toggle('scrolled', window.scrollY > 20)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const goTo = (hash) => {
    setMenuOpen(false)
    const el = document.querySelector(hash)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(form.subject || 'Portfolio enquiry')
    const body = encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)
    window.location.href = `mailto:dhanapaldigital2024@gmail.com?subject=${subject}&body=${body}`
    setFormStatus('Your email app should open with the message ready to send.')
  }

  const whatsappUrl = `https://wa.me/919150545744?text=${encodeURIComponent("Hi Dhanapal, I visited your portfolio and I'd like to discuss a digital marketing project.")}`

  return (
    <div className={`app theme-${theme}`}>
      <header className="site-header">
        <div className="nav-wrap">
          <a className="brand" href="#home" onClick={(e) => { e.preventDefault(); goTo('#home') }} aria-label="Dhanapal home">
            <span className="brand-mark">D</span>
            <span className="brand-name">DHANAPAL<span className="brand-dot">.</span></span>
          </a>
          <button className={`menu-toggle ${menuOpen ? 'open' : ''}`} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((v) => !v)}>
            <span /><span />
          </button>
          <nav id="main-nav" className={`nav ${menuOpen ? 'open' : ''}`}>
            <ul className="nav-links">
              {navLinks.map((link) => (
                <li key={link.href}><a href={link.href} onClick={(e) => { e.preventDefault(); goTo(link.href) }}>{link.label}</a></li>
              ))}
            </ul>
            <div className="nav-actions">
              <button type="button" className="theme-toggle" onClick={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))} aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'} title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}>
                <span className="theme-toggle-icon" aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
                <span className="theme-toggle-text">{theme === 'dark' ? 'Light' : 'Dark'}</span>
              </button>
              <a className="btn btn-secondary nav-cta" href="/Dhanapal_Resume.pdf" download><Icon name="download" /> Resume</a>
            </div>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-bg" aria-hidden="true"><span className="orb orb-a" /><span className="orb orb-b" /><span className="grid-lines" /></div>
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-eyebrow"><span className="pulse-dot" />Open to Digital Marketing Opportunities</p>
              <p className="hero-kicker">Hi, I&apos;m Dhanapal</p>
              <h1>Turning Digital Strategies<span className="text-gradient"> Into Business Growth.</span></h1>
              <p className="hero-lead">Digital Marketing Specialist &amp; Freelancer based in Chennai, helping businesses build their online presence, generate quality leads, and grow through SEO, paid advertising, social media marketing, and WordPress.</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#contact" onClick={(e) => { e.preventDefault(); goTo('#contact') }}>Let&apos;s Work Together <Icon name="arrow" /></a>
                <a className="btn btn-secondary" href="/Dhanapal_Resume.pdf" download><Icon name="download" /> Download Resume</a>
              </div>
              <div className="hero-meta">
                <span className="meta-location"><Icon name="pin" /> Chennai, Tamil Nadu, India</span>
                <span className="meta-divider" aria-hidden="true" />
                <a className="meta-link" href="https://linkedin.com/in/dhanapal2079" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
                <a className="meta-link" href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp" /> WhatsApp</a>
              </div>
              <div className="hero-tags" aria-label="Core skills">{heroTags.map((tag) => <span key={tag} className="tag">{tag}</span>)}</div>
            </div>
            <div className="hero-visual">
              <div className="portrait-card">
                <div className="portrait-glow" aria-hidden="true" />
                <div className="portrait-frame">
                  <img src="/assets/dhanapal.jpg" alt="Dhanapal, Digital Marketing Specialist" className="portrait" />
                  <div className="portrait-overlay" aria-hidden="true" />
                </div>
                <div className="float-card float-experience"><span className="float-number">2+</span><span className="float-label">Years of<br />Experience</span></div>
                <div className="float-card float-status"><span className="status-dot" aria-hidden="true" /><span>Available for projects</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-tint" id="about">
          <div className="container">
            <SectionHead eyebrow="About" title="Marketing that connects strategy to growth." text="I build practical digital marketing systems that help businesses get found, earn trust, and convert attention into enquiries." />
            <div className="about-layout">
              <div className="about-copy">
                <p>I&apos;m a Digital Marketing Specialist with hands-on experience in SEO, Meta Ads, Google Ads, social media marketing, and WordPress website development. I enjoy helping businesses improve their online visibility, attract potential customers, and build meaningful digital experiences.</p>
                <p>My approach combines creativity, marketing strategy, and performance analysis to deliver measurable business value. Whether it&apos;s a lead-generation campaign, a social media plan, or a WordPress website, I focus on work that supports real business goals.</p>
                <div className="about-points">
                  {['Performance-focused campaigns built around real business outcomes.', 'Clean, conversion-friendly WordPress websites and landing experiences.', 'Transparent communication with practical, data-informed decisions.'].map((point) => (
                    <div className="about-point" key={point}><span className="check-icon"><Icon name="check" /></span><span>{point}</span></div>
                  ))}
                </div>
              </div>
              <div className="stats-grid">
                {stats.map((item) => (<div className="stat-card" key={item.label}><p className="stat-value">{item.value}</p><p className="stat-label">{item.label}</p></div>))}
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="container">
            <SectionHead eyebrow="Skills" title="Technical Skills" text="The tools and capabilities I use across SEO, ads, social media, websites, and analytics." align="center" />
            <div className="skills-grid">
              {skillGroups.map((group) => (
                <article className="skill-card" key={group.title}>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((item) => <span key={item} className="skill-tag">{item}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="services-heading">
              <p className="services-kicker">What I Do</p>
              <h2 className="services-title">My <span className="services-title-accent">Services</span></h2>
              <p className="services-subtitle">Creative Digital Solutions to Grow Your Business.</p>
              <span className="services-heading-line" aria-hidden="true" />
            </div>

            <div className="services-grid-pro">
              {services.map((service) => {
                const isOpen = expandedService === service.num
                return (
                  <article className={`service-pro-card accent-${service.accent} ${isOpen ? 'is-open' : ''}`} key={service.num}>
                    <div className="service-pro-top">
                      <div className="service-pro-icon"><Icon name={service.icon} /></div>
                      <span className="service-pro-num">{service.num}</span>
                    </div>
                    <h3 className="service-pro-title">{service.title}</h3>
                    <p className="service-pro-desc">{service.desc}</p>

                    <div className={`service-pro-points-wrap ${isOpen ? 'open' : ''}`} aria-hidden={!isOpen}>
                      <p className="service-pro-points-label">Key services</p>
                      <ul className="service-pro-points">
                        {service.points.map((point) => (
                          <li key={point}><span className="service-point-check" aria-hidden="true"><Icon name="check" /></span><span>{point}</span></li>
                        ))}
                      </ul>
                    </div>

                    <button type="button" className="service-pro-more" onClick={() => setExpandedService(isOpen ? null : service.num)} aria-expanded={isOpen}>
                      <span>{isOpen ? 'Show Less' : 'Learn More'}</span>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`service-pro-more-icon ${isOpen ? 'rotated' : ''}`}>
                        <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                      </svg>
                    </button>
                  </article>
                )
              })}
            </div>

            <div className="services-cta">
              <div className="services-cta-copy">
                <p className="services-cta-kicker">Ready to grow?</p>
                <h3>Have a Project in Mind? Let&apos;s Work Together!</h3>
                <p>Let&apos;s build a digital strategy that brings the right audience, leads, and growth to your business.</p>
              </div>
              <a className="btn btn-primary services-cta-btn" href="#contact" onClick={(e) => { e.preventDefault(); goTo('#contact') }}>
                Get Started <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        <section className="section" id="achievements">
          <div className="container">
            <SectionHead eyebrow="Highlights" title="Achievements" text="Practical milestones and strengths from real digital marketing work — no inflated stats." align="center" />
            <div className="achievements-grid">
              {achievements.map((item) => (
                <article className="achievement-card" key={item.title}>
                  <div className="achievement-icon"><Icon name="check" /></div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section section-tint" id="contact">
          <div className="container">
            <SectionHead eyebrow="Contact" title="Find Me Online" text="Open to digital marketing projects, freelance work, and collaboration. The fastest way to reach me is WhatsApp or email." />
            <div className="contact-layout">
              <div className="contact-left">
                <div className="contact-cards">
                  {contactDetails.map((item) => (
                    <a key={item.label} className="contact-card" href={item.href} target={item.external ? '_blank' : undefined} rel={item.external ? 'noreferrer' : undefined}>
                      <span className="contact-card-label">{item.label}</span>
                      <span className="contact-card-value">{item.value}</span>
                    </a>
                  ))}
                </div>
                <div className="contact-actions">
                  <a className="btn btn-primary" href={whatsappUrl} target="_blank" rel="noreferrer"><Icon name="whatsapp" /> WhatsApp Me</a>
                  <a className="btn btn-secondary" href="mailto:dhanapaldigital2024@gmail.com"><Icon name="mail" /> Email Me</a>
                </div>
              </div>
              <div className="form-card">
                <form className="contact-form" onSubmit={handleSubmit}>
                  <label className="field"><span>Name</span><input type="text" name="name" value={form.name} onChange={handleFormChange} placeholder="Your name" required /></label>
                  <label className="field"><span>Email</span><input type="email" name="email" value={form.email} onChange={handleFormChange} placeholder="you@example.com" required /></label>
                  <label className="field"><span>Subject</span><input type="text" name="subject" value={form.subject} onChange={handleFormChange} placeholder="Project enquiry" /></label>
                  <label className="field"><span>Message</span><textarea name="message" value={form.message} onChange={handleFormChange} rows="5" placeholder="Tell me about your project or goal..." required /></label>
                  <button type="submit" className="btn btn-primary submit-btn">Send Message <Icon name="arrow" /></button>
                  <p className="form-note">This form opens your email app with the details pre-filled. You can also reach me directly on WhatsApp.</p>
                  {formStatus && <p className="form-status" role="status">{formStatus}</p>}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div className="footer-brand">
            <div className="brand brand-footer"><span className="brand-mark">D</span><span className="brand-name">DHANAPAL<span className="brand-dot">.</span></span></div>
            <p>Digital Marketing Specialist &amp; Freelancer helping businesses grow through SEO, ads, social media, and WordPress.</p>
          </div>
          <div className="footer-col">
            <p className="footer-title">Quick Links</p>
            <ul className="footer-links">{navLinks.map((link) => (<li key={link.href}><a href={link.href} onClick={(e) => { e.preventDefault(); goTo(link.href) }}>{link.label}</a></li>))}</ul>
          </div>
          <div className="footer-col">
            <p className="footer-title">Connect</p>
            <ul>
              <li><a href="mailto:dhanapaldigital2024@gmail.com">dhanapaldigital2024@gmail.com</a></li>
              <li><a href="tel:+919150545744">+91 9150545744</a></li>
              <li><a href="https://linkedin.com/in/dhanapal2079" target="_blank" rel="noreferrer">LinkedIn</a></li>
              <li><a href={whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a></li>
            </ul>
          </div>
        </div>
        <div className="container footer-bottom">
          <p>Â© {new Date().getFullYear()} Dhanapal. All rights reserved.</p>
          <p>Built with care in Chennai, India.</p>
        </div>
      </footer>

      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><Icon name="whatsapp" /></a>
    </div>
  )
}




