'use client'
import { useEffect } from 'react'
import { gsap } from 'gsap'
import { Flip } from 'gsap/Flip'

gsap.registerPlugin(Flip)

/**
 * ShowContentAnimator
 * - On first enter of the recovery section, orchestrates a Codrops-inspired reveal of 3 images + text.
 * - Uses data-animate markers placed on each section to scope animations.
 */
export default function ShowContentAnimator() {
  useEffect(() => {
    const recoveryImage = document.querySelector<HTMLElement>("[data-animate='recovery-image']")
    const recoveryText = document.querySelector<HTMLElement>("[data-animate='recovery-text']")
    const angelicaImage = document.querySelector<HTMLElement>("[data-animate='angelica-image']")
    const angelicaText = document.querySelector<HTMLElement>("[data-animate='angelica-text']")
    const expertImage = document.querySelector<HTMLElement>("[data-animate='expert-image']")
    const expertText = document.querySelector<HTMLElement>("[data-animate='expert-text']")

    if (!recoveryImage || !angelicaImage || !expertImage) return

    // initial state
    gsap.set(
      [recoveryImage, angelicaImage, expertImage, recoveryText, angelicaText, expertText].filter(
        Boolean
      ) as HTMLElement[],
      { opacity: 0, yPercent: 12 }
    )

    let hasRun = false
    const io = new IntersectionObserver(
      (entries) => {
        if (hasRun) return
        const first = entries.find((e) => e.isIntersecting)
        if (!first) return
        hasRun = true

        const tl = gsap.timeline({ defaults: { duration: 1, ease: 'power3.out' } })

        // images stagger up
        tl.to([recoveryImage, angelicaImage, expertImage], {
          opacity: 1,
          yPercent: 0,
          stagger: 0.15,
        }, 0)

        // texts follow
        const textTargets = [recoveryText, angelicaText, expertText].filter(Boolean) as HTMLElement[]
        if (textTargets.length) {
          tl.to(textTargets, { opacity: 1, yPercent: 0, stagger: 0.1 }, 0.1)
        }
      },
      { threshold: 0.2 }
    )

    io.observe(recoveryImage)
    return () => io.disconnect()
  }, [])

  return null
}
