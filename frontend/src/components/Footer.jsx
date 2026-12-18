import { HiMail, HiPhone, HiLocationMarker } from 'react-icons/hi'
import { images, navLinks } from '../data'
import NavLink from './NavLink'

const year = new Date().getFullYear()

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="container footer__grid">
        <div>
          <div className="footer__logo">
            <img src={images.logo} alt="CruxCare" />
          </div>
          <p className="footer__tag">Your Facility. Our Responsibility.</p>
          <p className="footer__text">
            Professional cleaning, property maintenance and facility management solutions for businesses,
            churches and residential properties across Dallas–Fort Worth.
          </p>
        </div>
        <div>
          <h4>Navigation</h4>
          <ul>
            {navLinks.map((l) => (
              <li key={l.label}>
                <NavLink to={l.to}>{l.label}</NavLink>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h4>Contact Us</h4>
          <ul className="footer__contact">
            <li>
              <HiLocationMarker /> Dallas–Fort Worth Metroplex, TX
            </li>
            <li>
              <HiPhone /> <a href="tel:+12145550123">(214) 555-0123</a>
            </li>
            <li>
              <HiMail /> <a href="mailto:info@cruxcarefmg.com">info@cruxcarefmg.com</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="container footer__bottom">
        <span>© {year} CruxCare Facility Management Group LLC. All rights reserved.</span>
        <span>DFW // Commercial · Church · Residential</span>
      </div>
    </footer>
  )
}
