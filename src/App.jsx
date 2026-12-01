import React, { useState } from 'react'
import {
  ArrowUpRight, Menu, X, Network, Cable, Server, Database, ShieldCheck,
  Zap, Store, ClipboardCheck, Wifi, Router, Video, ChevronDown, Mail,
  MapPin, Globe2, CheckCircle2, ArrowRight
} from 'lucide-react'

const email = 'mohan@hinisys.com'

const services = [
  { icon: Cable, number: '01', title: 'Structured Cabling', text: 'Reliable copper and fiber cabling, installation and testing built around recognised industry standards.', tags: ['CAT5E / CAT6 / CAT6A', 'Fiber optic', 'Testing & certification'] },
  { icon: Network, number: '02', title: 'Network Infrastructure', text: 'Plan, build and upgrade secure wired, wireless and multi-site networks that keep teams connected.', tags: ['LAN / WAN', 'Routing & VPN', 'Managed switches'] },
  { icon: Server, number: '03', title: 'Servers & Storage', text: 'Server selection, deployment, configuration and rack integration for dependable IT operations.', tags: ['Remote deployment', 'On-site installation', 'Rack integration'] },
  { icon: Database, number: '04', title: 'Data Center Solutions', text: 'End-to-end data center planning with resilient power, cooling, cabling and infrastructure design.', tags: ['Design & implementation', 'Power & cooling', 'Documentation'] },
  { icon: ShieldCheck, number: '05', title: 'Security & Surveillance', text: 'Integrated CCTV, access control and network security solutions to help protect people and assets.', tags: ['CCTV systems', 'Access control', 'Firewall / IPS / IDS'] },
  { icon: Zap, number: '06', title: 'IT Power Solutions', text: 'UPS solutions, site assessment and technical guidance for reliable power continuity.', tags: ['UPS systems', 'Power assessment', 'Support services'] },
  { icon: Store, number: '07', title: 'Retail Solutions', text: 'Retail technology combining point-of-sale systems, peripherals, software and infrastructure.', tags: ['POS systems', 'Retail hardware', 'Turnkey solutions'] },
  { icon: ClipboardCheck, number: '08', title: 'Project Management', text: 'Practical consulting and project coordination to align delivery with your requirements and budget.', tags: ['Needs assessment', 'Site survey', 'Delivery planning'] },
]

const capabilities = [
  { icon: Router, title: 'Routing & VPN', text: 'Connected business locations with secure voice, data and multimedia traffic.' },
  { icon: Wifi, title: 'Wireless Networks', text: 'Flexible wireless connectivity for offices, facilities and high-traffic environments.' },
  { icon: ShieldCheck, title: 'Firewall & Network Security', text: 'Security design and implementation to help safeguard systems, data and users.' },
  { icon: Video, title: 'VoIP & Collaboration', text: 'Modern communication options designed to improve flexibility and functionality.' },
]

function Logo() {
  return <a className="brand" href="#home" aria-label="Hinisys home">
    <span className="brand-h">H</span><span className="brand-i">i</span><span className="brand-n">n</span><span className="brand-i2">i</span><span className="brand-s">s</span><span className="brand-y">y</span><span className="brand-s2">s</span>
  </a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeFaq, setActiveFaq] = useState(0)
  const [sent, setSent] = useState(false)

  const nav = [['Home', '#home'], ['About', '#about'], ['Services', '#services'], ['Expertise', '#expertise'], ['Contact', '#contact']]
  const faqs = [
    ['What industries can Hinisys support?', 'Hinisys provides IT infrastructure and technology solutions for a range of business environments, including offices, retail operations and data center facilities.'],
    ['Can you work with an existing network?', 'Yes. The company profile describes planning, building and upgrading existing networks, as well as implementing new infrastructure.'],
    ['Do you provide project consulting?', 'Yes. Hinisys consulting begins with understanding your needs, objectives and budget, followed by assessment, site coordination and a suitable project plan.']
  ]

  const handleSubmit = (e) => {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const subject = encodeURIComponent(`Website enquiry: ${data.get('name')}`)
    const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nService: ${data.get('service')}\n\nMessage:\n${data.get('message')}`)
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`
    setSent(true)
  }

  return <>
    <div className="topline"><div className="wrap topline-inner"><span><Globe2 size={14}/> IT infrastructure & technology solutions</span><a href={`mailto:${email}`}><Mail size={14}/> {email}</a></div></div>
    <header className="header">
      <div className="wrap nav-wrap">
        <Logo />
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? <X/> : <Menu/>}</button>
        <nav className={menuOpen ? 'nav open' : 'nav'}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={16}/></a>
        </nav>
      </div>
    </header>

    <main>
      <section className="hero" id="home">
        <div className="hero-grid"></div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot"></span> CONNECTING BUSINESS TO WHAT’S NEXT</div>
            <h1>Technology that<br/><em>keeps business</em><br/>moving forward.</h1>
            <p>From network foundations to data center environments, Hinisys designs, implements and maintains the IT infrastructure that helps businesses work with confidence.</p>
            <div className="hero-actions"><a className="btn btn-yellow" href="#services">Explore our services <ArrowUpRight size={18}/></a><a className="text-link" href="#about">Discover Hinisys <ArrowRight size={17}/></a></div>
            <div className="hero-proof"><div className="proof-mark"><CheckCircle2 size={17}/></div><span>Designed around your business needs<br/><b>Planning · Implementation · Support</b></span></div>
          </div>
          <div className="hero-visual">
            <div className="hero-image"></div>
            <div className="image-shade"></div>
            <div className="floating-card card-top"><span className="float-icon"><Network size={20}/></span><div><b>Connected infrastructure</b><small>Built for dependable operations</small></div></div>
            <div className="floating-card card-bottom"><span className="pulse"></span><div><b>One technology partner</b><small>From planning to implementation</small></div></div>
            <div className="hero-vertical">HINISYS / TECHNOLOGY PARTNER</div>
          </div>
        </div>
        <div className="hero-bottom"><div className="wrap hero-bottom-inner"><span>NETWORKS</span><i></i><span>DATA CENTERS</span><i></i><span>SECURITY</span><i></i><span>IT POWER</span><i></i><span>RETAIL TECHNOLOGY</span></div></div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="wrap intro-grid">
          <div className="section-kicker"><span>01 / ABOUT HINISYS</span><div className="kicker-line"></div></div>
          <div className="intro-main">
            <h2>Strong foundations.<br/><span>Smarter possibilities.</span></h2>
            <div className="intro-text"><p>Hinisys is an IT service provider focused on designing, implementing and maintaining IT infrastructure. The company works to deliver reliable infrastructure that supports business demands and practical technology solutions.</p><p>Our team brings experience across planning, implementation and maintenance. We focus on understanding each project, meeting delivery timeframes and building long-term client relationships.</p><a className="dark-link" href="#contact">Talk to our team <ArrowUpRight size={17}/></a></div>
          </div>
          <div className="intro-stats">
            <div className="stat"><strong>01</strong><span>Understand<br/>your requirements</span></div>
            <div className="stat"><strong>02</strong><span>Design the right<br/>solution</span></div>
            <div className="stat"><strong>03</strong><span>Implement with<br/>care</span></div>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="wrap">
          <div className="section-head"><div><div className="section-kicker"><span>02 / WHAT WE DO</span><div className="kicker-line"></div></div><h2>Complete solutions.<br/><span>Connected thinking.</span></h2></div><p>Technology works best when every part works together. Explore the core services Hinisys brings to your infrastructure projects.</p></div>
          <div className="service-grid">
            {services.map(({icon: Icon, number, title, text, tags}) => <article className="service-card" key={number}>
              <div className="service-card-top"><span className="service-icon"><Icon size={23}/></span><span className="service-number">{number}</span></div>
              <h3>{title}</h3><p>{text}</p>
              <div className="tag-list">{tags.map(t => <span key={t}>{t}</span>)}</div>
              <a href="#contact" aria-label={`Enquire about ${title}`}><ArrowUpRight size={19}/></a>
            </article>)}
          </div>
        </div>
      </section>

      <section className="expertise section-pad" id="expertise">
        <div className="wrap expertise-grid">
          <div className="expertise-photo"><div className="photo-label"><span>HINISYS</span><b>Infrastructure<br/>that works.</b></div></div>
          <div className="expertise-content">
            <div className="section-kicker light"><span>03 / OUR EXPERTISE</span><div className="kicker-line"></div></div>
            <h2>Make every connection<br/><em>count.</em></h2>
            <p className="expertise-lead">A dependable technology environment is built from the details. Hinisys brings together the network, security, communication and infrastructure components your business relies on.</p>
            <div className="capability-list">
              {capabilities.map(({icon: Icon, title, text}) => <div className="capability" key={title}><span><Icon size={20}/></span><div><h3>{title}</h3><p>{text}</p></div><ArrowUpRight size={17}/></div>)}
            </div>
          </div>
        </div>
      </section>

      <section className="approach section-pad">
        <div className="wrap">
          <div className="section-head approach-head"><div><div className="section-kicker"><span>04 / HOW WE WORK</span><div className="kicker-line"></div></div><h2>Clear process.<br/><span>Confident delivery.</span></h2></div><p>We begin with your requirements and work collaboratively to shape a solution that fits your objectives and budget.</p></div>
          <div className="steps">
            {[['01','Discover','Understand your needs, priorities, site and business objectives.'],['02','Design','Develop a practical technical plan aligned with your requirements.'],['03','Implement','Coordinate deployment, installation and integration.'],['04','Support','Help maintain reliable operations and long-term value.']].map(([n,t,d]) => <div className="step" key={n}><span>{n}</span><h3>{t}</h3><p>{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="faq section-pad">
        <div className="wrap faq-grid"><div><div className="section-kicker"><span>05 / GOOD TO KNOW</span><div className="kicker-line"></div></div><h2>Questions,<br/><span>answered.</span></h2><p className="faq-intro">A little more about how Hinisys approaches IT infrastructure projects.</p></div>
          <div className="faq-list">{faqs.map(([q,a],i) => <div className={activeFaq === i ? 'faq-item active' : 'faq-item'} key={q}><button onClick={() => setActiveFaq(activeFaq === i ? -1 : i)}><span>{q}</span><ChevronDown size={19}/></button>{activeFaq === i && <p>{a}</p>}</div>)}</div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-copy"><div className="section-kicker light"><span>06 / START A CONVERSATION</span><div className="kicker-line"></div></div><h2>Let’s build a<br/><em>better-connected</em><br/>business.</h2><p>Have an infrastructure project in mind? Tell us what you’re looking to achieve. Our team would be glad to hear from you.</p><a className="contact-email" href={`mailto:${email}`}><Mail size={19}/>{email}<ArrowUpRight size={18}/></a></div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <h3>Send us an enquiry</h3><p>Share a few details and we’ll connect by email.</p>
            <label>Your name<input name="name" placeholder="Enter your name" required/></label>
            <label>Email address<input name="email" type="email" placeholder="you@company.com" required/></label>
            <label>Area of interest<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(s => <option key={s.number}>{s.title}</option>)}</select></label>
            <label>How can we help?<textarea name="message" rows="4" placeholder="Tell us a little about your project..." required></textarea></label>
            <button className="btn btn-yellow submit-btn" type="submit">Send enquiry <ArrowUpRight size={18}/></button>
            {sent && <small className="form-note">Your email app should open with the enquiry details ready to send.</small>}
          </form>
        </div>
      </section>
    </main>

    <footer className="footer">
      <div className="wrap footer-main"><div><Logo/><p>IT infrastructure designed around<br/>the way your business works.</p></div><div className="footer-links"><b>Explore</b><a href="#about">About Hinisys</a><a href="#services">Our services</a><a href="#expertise">Our expertise</a></div><div className="footer-links"><b>Get in touch</b><a href={`mailto:${email}`}>{email}</a><a href="https://www.hinisys.com" target="_blank" rel="noreferrer">www.hinisys.com <ArrowUpRight size={13}/></a></div></div>
      <div className="wrap footer-bottom"><span>© {new Date().getFullYear()} Hinisys. All rights reserved.</span><a href="#home">Back to top ↑</a></div>
    </footer>
  </>
}

export default App
