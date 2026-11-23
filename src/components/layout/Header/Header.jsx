import { useState, useEffect } from 'react'
import ThemeToggle from '../../common/ThemeToggle/ThemeToggle'
import Button from '../../common/Button/Button'
import { NAV_LINKS } from '../../../constants/data'
import './Header.scss'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
      <div className="container">
        <div className="header__inner">
          {/* Brand Logo */}
          <a href="#" className="header__logo">
            <div className="header__logo-mark">س</div>
            <div className="header__logo-text">
              <strong>ساروج استپادا</strong>
              <span>چسب و ملات ساختمانی</span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="header__nav" aria-label="منوی اصلی">
            {NAV_LINKS.map(link => (
              <a
                key={link.id}
                href={link.href}
                className={`header__nav-link ${link.id === 'home' ? 'header__nav-link--active' : ''}`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Header Actions */}
          <div className="header__actions">
            <ThemeToggle />

            <div className="header__cta">
              <Button
                variant="primary"
                size="sm"
                icon="phone_in_talk"
                href="#contact"
              >
                مشاوره و خرید
              </Button>
            </div>

            <button
              type="button"
              className="header__menu-btn"
              onClick={() => setMobileMenuOpen(prev => !prev)}
              aria-label={mobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
            >
              <span className="material-symbols-outlined">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="header__drawer">
          {NAV_LINKS.map(link => (
            <a
              key={link.id}
              href={link.href}
              className="header__drawer-link"
              onClick={() => setMobileMenuOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="header__drawer-actions">
            <Button
              variant="primary"
              size="md"
              fullWidth
              icon="phone_in_talk"
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
            >
              مشاوره و خرید (۰۲۱-۸۸۴۵۶۷۸۹)
            </Button>
          </div>
        </div>
      )}
    </header>
  )
}
