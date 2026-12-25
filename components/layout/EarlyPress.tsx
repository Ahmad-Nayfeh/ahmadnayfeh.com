"use client"

import { useEffect } from "react"

/** A press waits this long for the scripts; later than that it would come as a surprise. */
const PATIENCE = 8000

/** Presses the remembered button once the page is awake, if it is still in view. */
export default function EarlyPress() {
  useEffect(() => {
    const early = window.earlyPress
    if (!early) return
    early.stop()
    delete window.earlyPress
    if (!early.last || Date.now() - early.last.at > PATIENCE) return
    const { control, state } = early.last
    // After the other parts of the page have taken over their controls too.
    setTimeout(() => {
      // Pressed in the very moment the page woke up, and answered: a second press would close the menu again.
      if (`${control.ariaExpanded}/${control.ariaPressed}` !== state) return
      const place = (control.closest("label") ?? control).getBoundingClientRect()
      if (!control.isConnected || place.bottom < 0 || place.top > innerHeight) return
      // The browser has marked the choice already; without this the press would change nothing.
      if (control instanceof HTMLInputElement) control.checked = false
      control.click()
    })
  }, [])
  return null
}
