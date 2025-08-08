Goal: Orchestrate a Codrops-style intro → hero entrance → header text effect → staggered overlapping reveals of RecoveryReImagined, MeetAngelica, ExpertApproach using Motion + GSAP.

High-level sequence

1. Render `Landing` as intro. When it calls `onComplete()`, mark `introDone=true`.
2. Pre-set sections (`Hero`, `RecoveryReImagined`, `MeetAngelica`, `ExpertApproach`) opacity 0 and y=40.
3. Timeline when `introDone` becomes true:
   - Hero wrapper: fade+lift+slight scale settle.
   - Inside Hero: split H1 into spans and animate each word from below with rotateX, then reveal H2 with clip-path.
   - Stagger-in Recovery (t), Meet (t-0.3), Expert (t-0.3) with overlaps and slight negative margins to visually overlap like the reference image.

Pseudocode

```
state: introDone=false

render: Landing(onComplete => introDone=true)
        wrappers: heroRef, recRef, meetRef, expertRef
        set([hero, rec, meet, expert], {opacity:0, y:40}) after introDone

timeline when introDone:
  tl.fromTo(hero, {opacity:0, y:20, scale:1.02}, {opacity:1, y:0, scale:1, d:1})
  tl.call(animateHeroText, [], '<+=0.2')
  tl.to(rec, {opacity:1, y:0}, '+=0.45')
    .to(meet, {opacity:1, y:0}, '-=0.3')
    .to(expert, {opacity:1, y:0}, '-=0.3')

animateHeroText():
  h1.text → wrap words in span
  gsap.fromTo(spans, {yPercent:130, rotateX:-60, opacity:0}, {yPercent:0, rotateX:0, opacity:1, stagger:0.05})
  gsap.fromTo(h2, {clipPath:'inset(0 0 100% 0)', opacity:0}, {clipPath:'inset(0 0 0% 0)', opacity:1})
```

Notes

- No vanilla GSAP DOM reparenting/Flip; rely on React + GSAP basics and Motion useScroll/useTransform.
- Section overlaps via wrapper classes with small negative top margins and staggered z-index.
- Sticky Hero uses Motion scale/opacity/z-index mapped to scroll to achieve zoom-away.
