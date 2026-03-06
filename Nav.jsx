import Link from 'next/link'

export default function Nav() {
  return (
    <nav className="nav">
      <div className="nav-logo">Product Leadership</div>
      <ul className="nav-links">
        <li><Link href="#curriculum">Curriculum</Link></li>
        <li><Link href="#faculty">Faculty</Link></li>
        <li><Link href="#outcomes">Outcomes</Link></li>
        <li><Link href="#pricing">Admissions</Link></li>
      </ul>
      <Link href="#pricing" className="nav-cta">Apply Now</Link>
    </nav>
  )
}
