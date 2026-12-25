"use client"

import { flushSync } from "react-dom"
import { useState, useEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { Menu, X, FileDown, Mail } from "lucide-react"
import SiteSearch from "@/components/SiteSearch"
import ThemeToggle from "@/components/ThemeToggle"
import { motion } from "@/app/ds/tokens"
import { siteConfig } from "@/config/site"
import { cn } from "@/lib/utils"
import { localePath, otherLocalePath, t, type Locale } from "@/i18n"

function isActivePath(pathname: string, path: string) {
  const p = pathname.endsWith("/") ? pathname : `${pathname}/`
  // The home link ("/" or "/ar/") is active only on the home page; the others also on their sub-pages.
  if (path === "/" || path === "/ar/") return p === path
  return p === path || p.startsWith(path)
}

/**
 * Site header: the name, the page links right beside it, and the actions at the far end.
 * Below 1200 px the links move into a menu that opens under the bar, over a dimmed page.
 */
export default function Navbar({ locale }: { locale: Locale }) {
  const [isOpen, setIsOpen] = useState(false)
  // Kept on the page for a moment after closing, while it fades out.
  const [shown, setShown] = useState(false)
  const menuButton = useRef<HTMLButtonElement>(null)
  const pathname = usePathname()
  const d = t(locale)

  const nav = [
    { name: d.nav.home, path: localePath(locale, "/") },
    { name: d.nav.apps, path: localePath(locale, "/apps/") },
    { name: d.nav.projects, path: localePath(locale, "/projects/") },
    { name: d.nav.notebook, path: localePath(locale, "/notebook/") },
    { name: d.nav.about, path: localePath(locale, "/about/") },
  ]

  // Another page: the menu closes. Not at the start, when it may just have been opened.
  const shownPath = useRef(pathname)
  useEffect(() => {
    if (shownPath.current === pathname) return
    shownPath.current = pathname
    setIsOpen(false)
  }, [pathname])

  useEffect(() => {
    if (isOpen) return setShown(true)
    const timer = setTimeout(() => setShown(false), motion.duration.fast)
    return () => clearTimeout(timer)
  }, [isOpen])

  // While the menu is open: Escape closes it and the page behind does not scroll.
  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setIsOpen(false)
      menuButton.current?.focus()
    }
    const wide = window.matchMedia("(min-width: 1200px)")
    const onWide = () => wide.matches && setIsOpen(false)
    const root = document.documentElement
    const before = root.style.overflowY
    root.style.overflowY = "hidden"
    window.addEventListener("keydown", onKey)
    wide.addEventListener("change", onWide)
    return () => {
      root.style.overflowY = before
      window.removeEventListener("keydown", onKey)
      wide.removeEventListener("change", onWide)
    }
  }, [isOpen])

  const langSwitch = (
    <a href={otherLocalePath(locale, pathname)} lang={locale === "en" ? "ar" : "en"} dir={locale === "en" ? "rtl" : "ltr"} aria-label={d.switchAria} className="btn btn-text mx-0">
      {d.switchLabel}
    </a>
  )

  return (
    <header className="site-header">
      <div className="site-bar wrap flex flex-wrap items-center justify-between gap-x-4">
        <div className="flex min-w-0 items-center gap-2 lg:gap-8">
          <button
            type="button"
            className="btn btn-icon -ms-2 lg:hidden"
            onClick={(e) => {
              // Opened with the keyboard (no pointer): the next stop is the menu, not the rest of the bar.
              const byKeyboard = e.detail === 0
              flushSync(() => setIsOpen((o) => !o))
              if (byKeyboard && !isOpen) document.querySelector<HTMLElement>("#mobile-nav a")?.focus()
            }}
            aria-expanded={isOpen}
            ref={menuButton}
            aria-controls="mobile-nav"
            aria-label={isOpen ? d.menuClose : d.menuOpen}
          >
            {isOpen ? <X size={24} aria-hidden /> : <Menu size={24} aria-hidden />}
          </button>
          <a href={localePath(locale, "/")} dir="ltr" className="inline-flex min-h-12 min-w-0 flex-wrap items-center text-ds-label font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/icon.svg" alt="" width={24} height={24} className="me-2 hidden h-6 w-6 min-[390px]:block" />
            ahmadnayfeh<span className="font-normal text-ds-fg-tertiary">.com</span>
          </a>
          <nav className="hidden items-center gap-6 lg:flex">
            {nav.map((item) => {
              const active = isActivePath(pathname, item.path)
              return (
                <a key={item.path} href={item.path} aria-current={active ? "page" : undefined} className="nav-link">
                  {active && <span aria-hidden className="nav-dot" />}
                  {item.name}
                </a>
              )
            })}
          </nav>
        </div>
        <div className="ms-auto flex items-center gap-2">
          <SiteSearch locale={locale} />
          {langSwitch}
          <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary hidden lg:inline-flex">
            <FileDown size={16} aria-hidden />
            {d.cv}
          </a>
          <ThemeToggle locale={locale} compact className="hidden sm:inline-flex" />
        </div>
      </div>

      {(isOpen || shown) && (
        <div className={cn("lg:hidden", !isOpen && "is-leaving pointer-events-none")} inert={!isOpen}>
          <button type="button" tabIndex={-1} aria-hidden onClick={() => setIsOpen(false)} className="fade-in absolute inset-x-0 top-full h-screen w-full cursor-default bg-ds-scrim" />
          <nav
            id="mobile-nav"
            // With large text the bar is taller than usual; the menu ends where the screen ends.
            ref={(el) => el?.style.setProperty("--bar-end", `${el.closest("header")!.getBoundingClientRect().bottom}px`)}
            className="on-raised rise-in absolute inset-x-0 top-full site-menu overflow-y-auto rounded-b-sheet bg-ds-raised shadow-ds-overlay">
            <ul className="wrap pb-6 pt-2">
              {nav.map((item) => {
                const active = isActivePath(pathname, item.path)
                return (
                  <li key={item.path}>
                    <a href={item.path} aria-current={active ? "page" : undefined} className={cn("row-link -mx-3 flex min-h-12 items-center gap-3 px-3 text-ds-heading", active ? "text-ds-fg" : "font-normal text-ds-fg-secondary")}>
                      {item.name}
                      {active && <span aria-hidden className="nav-dot" />}
                    </a>
                  </li>
                )
              })}
              <li className="mt-4 sm:hidden">
                <ThemeToggle locale={locale} className="!grid w-full" />
              </li>
              <li className="mt-4 flex flex-wrap gap-3">
                <a href={siteConfig.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
                  <FileDown size={16} aria-hidden />
                  {d.cv}
                </a>
                <a href={`mailto:${siteConfig.contact.email}`} className="btn btn-secondary">
                  <Mail size={16} aria-hidden />
                  {t(locale).aboutPage.email}
                </a>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  )
}
