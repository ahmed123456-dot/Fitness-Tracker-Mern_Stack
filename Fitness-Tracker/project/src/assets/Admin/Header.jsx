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

const Header = () => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    getProfile()
      .then((res) => setUser(res.data.user))
      .catch(() => setUser(null)) // login nahi hai to bas "Become a member" dikhao
      .finally(() => setLoading(false))
  }, [])

  // Escape dabane ya screen bari hone par mobile menu band kar do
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
        .header-area { --hdr-accent: #e8202a; }

        .hdr-logo img { max-width: 100%; height: auto; }

        /* Active page */
        .header-area .main-menu #navigation li a.hdr-active { color: var(--hdr-accent); }

        /* "Become a member" button */
        .header-area .header-right-btn .header-btn {
          display: inline-flex !important;
          align-items: center;
          justify-content: center;
          min-height: 48px;
          padding: 0 30px !important;
          line-height: 1 !important;
          border-radius: 999px;
          font-size: 15px;
          font-weight: 700;
          white-space: nowrap;
          cursor: pointer;
          transition: transform .2s ease, box-shadow .2s ease;
        }
        .header-area .header-right-btn .header-btn:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
        }

        /* User icon (logged in) */
        .hdr-avatar {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 46px;
          height: 46px;
          border-radius: 50%;
          background: var(--hdr-accent);
          color: #fff !important;
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
          transition: transform .2s ease, filter .2s ease;
        }
        .hdr-avatar:hover { transform: translateY(-1px); filter: brightness(.92); }
        .hdr-avatar:focus-visible,
        .hdr-toggle:focus-visible,
        .hdr-panel a:focus-visible {
          outline: 3px solid #111;
          outline-offset: 2px;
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
          border-radius: 10px;
          background: var(--hdr-accent);
          box-shadow: 0 4px 14px rgba(0, 0, 0, 0.2);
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
          border-radius: 14px;
          background: #fff;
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
        .hdr-panel .hdr-panel-cta { margin-top: 14px; }
        .hdr-panel .hdr-panel-cta .header-btn,
        .hdr-panel .hdr-panel-cta .hdr-profile-link {
          display: flex !important;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          min-height: 52px;
          padding: 0 24px !important;
          border-radius: 999px;
          font-size: 16px;
          font-weight: 700;
          line-height: 1 !important;
        }
        .hdr-panel .hdr-profile-link {
          background: var(--hdr-accent);
          color: #fff !important;
        }

        @media (prefers-reduced-motion: reduce) {
          .hdr-toggle span,
          .hdr-avatar,
          .header-area .header-right-btn .header-btn { transition: none; }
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
