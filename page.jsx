import Nav from '@/components/Nav'
import Marquee from '@/components/Marquee'
import ScrollReveal from '@/components/ScrollReveal'

const modules = [
  { num: '01', title: 'The Founder\'s Design Mind', desc: 'Develop a design philosophy rooted in business thinking. Learn to see what competitors miss and use design as a strategic lens.' },
  { num: '02', title: 'User Intelligence & Research', desc: 'Go beyond surveys. Build qualitative research muscle, synthesize insight, and translate it into product direction.' },
  { num: '03', title: 'Systems & Scalable Design', desc: 'Design systems that grow with your company. Understand the architecture of great product design at scale.' },
  { num: '04', title: 'Brand as Business Strategy', desc: 'Build a brand that earns trust before a product even ships. Study how brand creates lasting competitive moats.' },
  { num: '05', title: 'Venture Building Studio', desc: 'Apply everything to a real venture concept. Validate, prototype, and present to a panel of investors and operators.' },
  { num: '06', title: 'Fundraising & Storytelling', desc: 'Learn how design founders pitch differently. Build a narrative that makes your vision feel inevitable to investors.' },
]

const faculty = [
  { initials: 'AR', name: 'Aryan Rastogi', role: 'Design Strategy', bio: 'Former Head of Design at a Series B fintech. Built design teams from 0 to 40. Advisor to 6 startups.' },
  { initials: 'SM', name: 'Shruti Mehta', role: 'Venture Building', bio: '2x founder. Exited her design consultancy to a global agency. Investor in 12 design-led companies.' },
  { initials: 'KP', name: 'Karan Patel', role: 'Product Leadership', bio: 'CPO at a unicorn. Previously led product at Flipkart. Teaches product strategy at IIM-A.' },
  { initials: 'NB', name: 'Neha Bhatia', role: 'Brand & Storytelling', bio: 'Brand strategist behind 3 category-defining consumer brands in India. TEDx Speaker.' },
]

const outcomes = [
  'A working venture concept validated with real users',
  'A personal design thesis that defines your founding approach',
  'Access to a curated network of 200+ design founders and investors',
  'A pitch deck, brand identity, and prototype ready for investors',
  '6 months of post-programme mentorship from faculty',
  'A cohort of 29 peers who will push and support you for life',
]

const testimonials = [
  { text: 'This programme forced me to think like an owner, not an executor. I left with a business, not just a certificate.', author: 'Rohan Verma', company: 'Co-founder, Arcform Studio' },
  { text: "The faculty doesn't teach theory. They bring you into their actual decision-making. That's rare and genuinely invaluable.", author: 'Priya Nair', company: 'Head of Product, Razorpay' },
  { text: 'I came in as a senior designer. I left as a founder. The distinction matters more than I realised before joining.', author: 'Tanvi Joshi', company: 'Founder, Luma Health' },
]

const plans = [
  {
    plan: 'Self-Funded',
    amount: '₹1.2L',
    period: 'One-time · No EMI',
    featured: false,
    features: ['Full 18-week programme access', 'All live sessions & recordings', 'Venture Building Studio', 'Cohort community access', '3-month post-programme support'],
  },
  {
    plan: 'Deferred Tuition',
    amount: '₹0',
    period: 'Pay after placement · 15% of first-year salary',
    featured: true,
    features: ['Everything in Self-Funded', 'Priority placement support', '1-on-1 career coaching', 'Investor introductions', '6-month post-programme support'],
  },
  {
    plan: 'Corporate Sponsorship',
    amount: '₹1.8L',
    period: 'Employer-sponsored · Invoice provided',
    featured: false,
    features: ['Everything in Self-Funded', 'Corporate invoice & tax docs', 'Dedicated L&D contact', 'Team cohort discounts', '12-month post-programme support'],
  },
]

export default function Home() {
  return (
    <>
      <Nav />

      {/* HERO */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-line" />
        <div className="hero-tag">School of Entrepreneurship · Cohort 01 · 2025</div>
        <h1 className="hero-title">
          Become a<br />
          <em>Design</em><br />
          Founder.
        </h1>
        <div className="hero-bottom">
          <p className="hero-desc">
            A rigorous, practitioner-led programme for builders who believe that great design is the ultimate unfair advantage in building companies.
          </p>
          <div className="hero-stats">
            {[['18', 'Week Programme'], ['30', 'Seats Only'], ['12+', 'Expert Mentors']].map(([num, label]) => (
              <div key={label}>
                <div className="stat-num">{num}</div>
                <div className="stat-label">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* ABOUT */}
      <ScrollReveal>
        <section className="about" id="about">
          <div>
            <div className="section-label">What This Is</div>
            <h2 className="about-title">
              Design is not a<br />department.<br />It&apos;s a <em>founding</em> skill.
            </h2>
          </div>
          <div>
            <p className="about-text">
              The Design Founder is a flagship programme at the School of Entrepreneurship by Product Leadership. It&apos;s built for product managers, designers, and early-stage founders who want to lead companies — not just ship features.
            </p>
            <p className="about-text">
              Across 18 weeks, you&apos;ll work with practitioners who have built, scaled, and exited design-led businesses. You won&apos;t sit through lectures. You&apos;ll build a real venture, develop your design thesis, and emerge with a founder&apos;s toolkit.
            </p>
            <a href="#curriculum" className="about-link">Explore the Curriculum</a>
          </div>
        </section>
      </ScrollReveal>

      {/* CURRICULUM */}
      <ScrollReveal>
        <section className="curriculum" id="curriculum">
          <div className="curriculum-header">
            <div>
              <div className="section-label">Programme Structure</div>
              <h2 className="curriculum-title">Six modules.<br /><em>One founder.</em></h2>
            </div>
            <p className="curriculum-sub">Each module is four weeks of live sessions, studio work, and mentorship.</p>
          </div>
          <div className="modules">
            {modules.map((m) => (
              <div key={m.num} className="module">
                <div className="module-num">{m.num}</div>
                <div className="module-title">{m.title}</div>
                <p className="module-desc">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* FACULTY */}
      <ScrollReveal>
        <section className="faculty" id="faculty">
          <div className="faculty-header">
            <div className="section-label">Who Teaches Here</div>
            <h2 className="faculty-title">Taught by those who<br /><em>built it.</em></h2>
          </div>
          <div className="faculty-grid">
            {faculty.map((f) => (
              <div key={f.name} className="faculty-card">
                <div className="faculty-avatar">
                  <div className="avatar-initials">{f.initials}</div>
                </div>
                <div className="faculty-role">{f.role}</div>
                <div className="faculty-name">{f.name}</div>
                <p className="faculty-bio">{f.bio}</p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* OUTCOMES */}
      <ScrollReveal>
        <section className="outcomes" id="outcomes">
          <div className="outcomes-inner">
            <div>
              <div className="section-label">What You Leave With</div>
              <h2 className="outcomes-title">A founder&apos;s<br /><em>unfair</em><br />advantage.</h2>
              <ul className="outcome-list">
                {outcomes.map((o) => (
                  <li key={o} className="outcome-item">{o}</li>
                ))}
              </ul>
            </div>
            <div>
              {[['87%', 'of graduates moved into a founding, CPO, or leadership role within 12 months of the programme.'],
                ['₹4.2Cr', 'average funding raised by graduate ventures within 18 months of completing the cohort.'],
                ['3.1×', 'average salary increase for graduates who stayed in product roles after completing the programme.']
              ].map(([num, label]) => (
                <div key={num} className="big-stat">
                  <div className="big-stat-num">{num}</div>
                  <p className="big-stat-label">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* TESTIMONIALS */}
      <ScrollReveal>
        <section className="testimonials" id="testimonials">
          <div className="testimonials-header">
            <div className="section-label">Cohort Voices</div>
            <h2 className="testimonials-title">What our <em>graduates</em> say.</h2>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((t) => (
              <div key={t.author} className="testimonial-card">
                <div className="quote-mark">&ldquo;</div>
                <p className="testimonial-text">{t.text}</p>
                <div className="testimonial-author">{t.author}</div>
                <div className="testimonial-company">{t.company}</div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* PRICING */}
      <ScrollReveal>
        <section className="pricing" id="pricing">
          <div className="pricing-header">
            <div className="section-label">Admissions & Investment</div>
            <h2 className="pricing-title">Choose your <em>path in.</em></h2>
          </div>
          <div className="pricing-cards">
            {plans.map((p) => (
              <div key={p.plan} className={`pricing-card${p.featured ? ' featured' : ''}`}>
                {p.featured && <div className="featured-badge">Most Popular</div>}
                <div className="pricing-plan">{p.plan}</div>
                <div className="pricing-amount">{p.amount}</div>
                <div className="pricing-period">{p.period}</div>
                <ul className="pricing-features">
                  {p.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
                <a href="#" className={p.featured ? 'btn-primary' : 'btn-outline'}>
                  Apply for this path
                </a>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="cta-section">
          <div className="cta-eyebrow">Applications Close · March 31, 2025</div>
          <h2 className="cta-title">
            30 seats.<br /><em>One cohort.</em><br />Are you in?
          </h2>
          <p className="cta-subtitle">We review every application personally. No entrance exam. Just a conversation about what you want to build.</p>
          <div className="cta-btns">
            <a href="#" className="cta-btn-primary">Start Your Application</a>
            <a href="#" className="cta-btn-ghost">Schedule a Call</a>
          </div>
        </section>
      </ScrollReveal>

      {/* FOOTER */}
      <footer>
        <div className="footer-logo">Product Leadership</div>
        <div className="footer-text">© 2025 School of Entrepreneurship · productleadership.com</div>
        <ul className="footer-links">
          <li><a href="#">Instagram</a></li>
          <li><a href="#">LinkedIn</a></li>
          <li><a href="#">Contact</a></li>
        </ul>
      </footer>
    </>
  )
}
