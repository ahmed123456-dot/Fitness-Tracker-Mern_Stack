import React, { useEffect, useState } from 'react'
import logo from './img/logo/logo.png'
import { getProfile } from '../../api/auth'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/About' },
  { label: 'Services', href: '/Services' },
  { label: 'Schedule', href: '/Schedules' },
  { label: 'Feedback', href: '/Feedback' },
  { label: 'Contact', href: '/Contact' },
]

const UserIcon = ({ size = 22 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="8" r="4" />
    <path d="M4 21c0-4.2 3.6-7 8-7s8 2.8 8 7" />
  </svg>
)

const ArrowIcon = ({ size = 16 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12h14" />
    <path d="M13 6l6 6-6 6" />
  </svg>
)

const Header = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null)) // not logged in: just show "Become a member"
      .finally(() => setLoading(false))
  }, [])

  // Close the mobile menu on Escape or when the screen gets wide
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false)
    const onResize = () => window.innerWidth >= 992 && setMenuOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase() || '/'
  const isActive = (href) => path === (href === '/' ? '/' : href.toLowerCase())

  return (
    <>
      <style>{`
        .header-area { --hdr-accent: #ff4d4d; --hdr-accent-dark: #e63939; }

        .hdr-logo img { max-width: 100%; height: auto; }

        /* Active page */
        .header-area .main-menu #navigation li a.hdr-active { color: var(--hdr-accent); }

        /* "Become a member" button */
        .header-area .header-right-btn .header-btn,
        .hdr-panel .hdr-panel-cta .header-btn {
          display: inline-flex !important;
          align-items: center;
          justify-content: center;
          gap: 10px;
          min-height: 48px;
          padding: 0 26px !important;
          line-height: 1 !important;
          border: 0 !important;
          border-radius: 999px !important;
          background: linear-gradient(135deg, var(--hdr-accent), var(--hdr-accent-dark)) !important;
          color: #fff !important;
          font-size: 15px;
          font-weight: 700;
          letter-spacing: .2px;
          white-space: nowrap;
          cursor: pointer;
          box-shadow: 0 8px 22px rgba(255, 77, 77, 0.38);
          transition: transform .25s ease, box-shadow .25s ease, filter .25s ease;
        }
        .header-area .header-right-btn .header-btn:hover,
        .hdr-panel .hdr-panel-cta .header-btn:hover {
          transform: translateY(-2px);
          filter: brightness(1.05);
          box-shadow: 0 12px 28px rgba(255, 77, 77, 0.5);
        }
        .header-btn .hdr-btn-arrow { transition: transform .25s ease; }
        .header-btn:hover .hdr-btn-arrow { transform: translateX(4px); }

        /* User icon (logged in) */
        .hdr-avatar {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, var(--hdr-accent), var(--hdr-accent-dark));
          color: #fff !important;
          border: 3px solid #fff;
          box-shadow: 0 0 0 2px var(--hdr-accent), 0 8px 20px rgba(255, 77, 77, 0.35);
          transition: transform .25s ease, box-shadow .25s ease;
        }
        .hdr-avatar:hover {
          transform: translateY(-2px) scale(1.04);
          box-shadow: 0 0 0 2px var(--hdr-accent), 0 12px 26px rgba(255, 77, 77, 0.5);
        }
        /* Green "online" dot */
        .hdr-avatar::after {
          content: '';
          position: absolute;
          right: -1px;
          bottom: -1px;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: #22c55e;
          border: 2px solid #fff;
        }
        .hdr-avatar:focus-visible,
        .hdr-toggle:focus-visible,
        .header-btn:focus-visible,
        .hdr-panel a:focus-visible {
          outline: 3px solid #111;
          outline-offset: 3px;
        }

        /* Mobile hamburger */
        .hdr-toggle {
          display: inline-flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 5px;
          width: 46px;
          height: 46px;
          border: 0;
          border-radius: 12px;
          background: linear-gradient(135deg, var(--hdr-accent), var(--hdr-accent-dark));
          box-shadow: 0 6px 18px rgba(255, 77, 77, 0.35);
          cursor: pointer;
        }
        .hdr-toggle span {
          display: block;
          width: 22px;
          height: 2px;
          border-radius: 2px;
          background: #fff;
          transition: transform .25s ease, opacity .2s ease;
        }
        .hdr-toggle.open span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
        .hdr-toggle.open span:nth-child(2) { opacity: 0; }
        .hdr-toggle.open span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }

        /* Mobile panel */
        .hdr-panel {
          margin: 12px 0 8px;
          padding: 8px 20px 20px;
          border-radius: 16px;
          background: #fff;
          border-top: 4px solid var(--hdr-accent);
          box-shadow: 0 16px 40px rgba(0, 0, 0, 0.16);
        }
        .hdr-panel ul { list-style: none; margin: 0; padding: 0; }
        .hdr-panel li + li { border-top: 1px solid #eef1f3; }
        .hdr-panel ul a {
          display: block;
          padding: 14px 4px;
          font-size: 16px;
          font-weight: 600;
          color: #111;
        }
        .hdr-panel ul a.hdr-active { color: var(--hdr-accent); }
        .hdr-panel .hdr-panel-cta { margin-top: 16px; }
        .hdr-panel .hdr-panel-cta .header-btn,
        .hdr-panel .hdr-panel-cta .hdr-profile-link {
          display: flex !important;
          width: 100%;
          min-height: 52px;
          font-size: 16px;
        }
        .hdr-panel .hdr-profile-link {
          align-items: center;
          justify-content: center;
          gap: 10px;
          padding: 0 24px;
          border-radius: 999px;
          background: linear-gradient(135deg, var(--hdr-accent), var(--hdr-accent-dark));
          color: #fff !important;
          font-weight: 700;
          line-height: 1;
          box-shadow: 0 8px 22px rgba(255, 77, 77, 0.38);
        }

        @media (prefers-reduced-motion: reduce) {
          .hdr-toggle span,
          .hdr-avatar,
          .header-btn,
          .header-btn .hdr-btn-arrow { transition: none; }
        }
      `}</style>

      <header>
        {/* Header Start */}
        <div className="header-area header-transparent">
          <div className="main-header header-sticky">
            <div className="container-fluid">
              <div className="row align-items-center">
                {/* Logo */}
                <div className="col-6 col-lg-2 col-xl-2">
                  <div className="logo hdr-logo">
                    <a href="/">
                      <img src={logo} alt="Home" />
                    </a>
                  </div>
                </div>

                <div className="col-6 col-lg-10 col-xl-10">
                  <div className="menu-main d-flex align-items-center justify-content-end">
                    {/* Desktop menu */}
                    <div className="main-menu f-right d-none d-lg-block">
                      <nav>
                        <ul id="navigation">
                          {NAV_LINKS.map((link) => (
                            <li key={link.href}>
                              <a
                                href={link.href}
                                className={isActive(link.href) ? 'hdr-active' : undefined}
                                aria-current={isActive(link.href) ? 'page' : undefined}
                              >
                                {link.label}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    </div>

                    {/* Desktop: member button / user icon */}
                    {!loading && (
                      <div className="header-right-btn f-right d-none d-lg-block ml-30">
                        {user ? (
                          <a
                            href="/User_Profile"
                            className="hdr-avatar"
                            aria-label="My profile"
                            title={user.name || 'My profile'}
                          >
                            <UserIcon />
                          </a>
                        ) : (
                          <a href="/Signup" className="btn header-btn">
                            Become a member
                            <span className="hdr-btn-arrow">
                              <ArrowIcon />
                            </span>
                          </a>
                        )}
                      </div>
                    )}

                    {/* Mobile: hamburger */}
                    <button
                      type="button"
                      className={`hdr-toggle d-lg-none${menuOpen ? ' open' : ''}`}
                      onClick={() => setMenuOpen((o) => !o)}
                      aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                      aria-expanded={menuOpen}
                      aria-controls="hdr-mobile-panel"
                    >
                      <span />
                      <span />
                      <span />
                    </button>
                  </div>
                </div>

                {/* Mobile menu panel */}
                {menuOpen && (
                  <div className="col-12 d-lg-none">
                    <nav id="hdr-mobile-panel" className="hdr-panel" aria-label="Main menu">
                      <ul>
                        {NAV_LINKS.map((link) => (
                          <li key={link.href}>
                            <a
                              href={link.href}
                              className={isActive(link.href) ? 'hdr-active' : undefined}
                              aria-current={isActive(link.href) ? 'page' : undefined}
                            >
                              {link.label}
                            </a>
                          </li>
                        ))}
                      </ul>

                      {!loading && (
                        <div className="hdr-panel-cta">
                          {user ? (
                            <a href="/User_Profile" className="hdr-profile-link">
                              <UserIcon size={20} />
                              My profile
                            </a>
                          ) : (
                            <a href="/Signup" className="btn header-btn">
                              Become a member
                              <span className="hdr-btn-arrow">
                                <ArrowIcon />
                              </span>
                            </a>
                          )}
                        </div>
                      )}
                    </nav>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Header End */}
      </header>
    </>
  )
}

export default Header