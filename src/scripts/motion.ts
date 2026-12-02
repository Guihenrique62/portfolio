/**
 * Motion global do site, guiado por atributos no HTML:
 *
 * - `data-split`         título revelado palavra a palavra por máscara ao entrar na tela.
 * - `data-scrub-words`   parágrafo que escurece palavra a palavra conforme o scroll (sempre legível).
 * - `data-parallax="40"` desloca o elemento ±40 px enquanto atravessa a tela (negativo inverte).
 * - `data-img-reveal`    moldura de imagem que abre por máscara; a imagem dentro faz parallax.
 * - `data-stagger`       filhos diretos entram em sequência (em lote, funciona em grades).
 * - `.btn`               botões magnéticos (só com mouse).
 * - `[data-scroll-progress]` barra fina de progresso de leitura.
 *
 * Scroll suave com Lenis (só desktop/mouse; toque segue nativo). Com prefers-reduced-motion
 * nada disso roda: o conteúdo já está na posição final e o scroll é o nativo.
 */
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { initReveal } from './reveal'

declare global {
  interface Window {
    __lenis?: Lenis
  }
}

const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches

export function initMotion() {
  initReveal()
  if (reduce) return
  gsap.registerPlugin(ScrollTrigger)
  smoothScroll()
  splitHeadings()
  scrubWords()
  parallax()
  imageReveals()
  staggers()
  magnetic()
  progressBar()
  // Fontes e imagens mudam a altura da página depois do primeiro cálculo.
  document.fonts?.ready.then(() => ScrollTrigger.refresh())
  addEventListener('load', () => ScrollTrigger.refresh(), { once: true })
}

function smoothScroll() {
  const lenis = new Lenis({ lerp: 0.1, anchors: true, autoRaf: false })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((time) => lenis.raf(time * 1000))
  gsap.ticker.lagSmoothing(0)
  window.__lenis = lenis
  // O pré-loader trava o scroll; se ele estiver na tela, o Lenis começa parado.
  if (document.documentElement.classList.contains('is-preloading')) lenis.stop()
}

/** Quebra o texto em palavras (preservando links e destaques internos). */
function splitWords(el: HTMLElement, masked: boolean) {
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  while (walker.nextNode()) nodes.push(walker.currentNode as Text)
  const words: HTMLElement[] = []
  for (const node of nodes) {
    const frag = document.createDocumentFragment()
    for (const part of node.data.split(/(\s+)/)) {
      if (!part) continue
      if (/^\s+$/.test(part)) {
        frag.append(part)
        continue
      }
      const inner = document.createElement('span')
      inner.className = 'split-wi'
      inner.textContent = part
      if (masked) {
        const outer = document.createElement('span')
        outer.className = 'split-w'
        outer.append(inner)
        frag.append(outer)
      } else frag.append(inner)
      words.push(inner)
    }
    node.replaceWith(frag)
  }
  return words
}

function splitHeadings() {
  document.querySelectorAll<HTMLElement>('[data-split]').forEach((el) => {
    el.classList.remove('reveal')
    const words = splitWords(el, true)
    gsap.set(words, { yPercent: 115, rotate: 3 })
    gsap.to(words, {
      yPercent: 0,
      rotate: 0,
      duration: 1.1,
      ease: 'expo.out',
      stagger: 0.035,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
}

function scrubWords() {
  document.querySelectorAll<HTMLElement>('[data-scrub-words]').forEach((el) => {
    el.classList.remove('reveal')
    const words = splitWords(el, false)
    // Começa num cinza que ainda passa no contraste AA (4,8:1 sobre o papel) e escurece até a cor final.
    gsap.fromTo(
      words,
      { color: '#646d84' },
      {
        color: getComputedStyle(el).color,
        ease: 'none',
        stagger: 0.1,
        scrollTrigger: { trigger: el, start: 'top 82%', end: 'bottom 50%', scrub: true },
      },
    )
  })
}

function parallax() {
  document.querySelectorAll<HTMLElement>('[data-parallax]').forEach((el) => {
    const v = Number(el.dataset.parallax) || 40
    gsap.fromTo(
      el,
      { y: v },
      { y: -v, ease: 'none', scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true } },
    )
  })
}

function imageReveals() {
  document.querySelectorAll<HTMLElement>('[data-img-reveal]').forEach((frame) => {
    const pic = frame.querySelector<HTMLElement>('picture')
    const img = frame.querySelector<HTMLElement>('img')
    if (!pic || !img) return
    gsap.set(frame, { clipPath: 'inset(100% 0% 0% 0% round 1.1rem)' })
    gsap.set(img, { scale: 1.3 })
    gsap
      .timeline({ scrollTrigger: { trigger: frame, start: 'top 85%', once: true } })
      .to(frame, { clipPath: 'inset(0% 0% 0% 0% round 1.1rem)', duration: 1.2, ease: 'expo.inOut' })
      // Libera o transform no fim para o zoom de hover em CSS voltar a funcionar.
      .to(img, { scale: 1, duration: 1.6, ease: 'expo.out', clearProps: 'transform' }, 0.15)
    // Parallax contínuo da imagem dentro da moldura (a <picture> já é maior que a moldura).
    gsap.fromTo(
      pic,
      { yPercent: -6 },
      { yPercent: 6, ease: 'none', scrollTrigger: { trigger: frame, start: 'top bottom', end: 'bottom top', scrub: true } },
    )
  })
}

function staggers() {
  document.querySelectorAll<HTMLElement>('[data-stagger]').forEach((group) => {
    const items = [...group.children] as HTMLElement[]
    items.forEach((i) => i.classList.remove('reveal'))
    gsap.set(items, { autoAlpha: 0, y: 70, rotate: 1.5 })
    ScrollTrigger.batch(items, {
      start: 'top 90%',
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, { autoAlpha: 1, y: 0, rotate: 0, duration: 1.1, ease: 'expo.out', stagger: 0.12, clearProps: 'transform' }),
    })
  })
}

/** Botões puxados levemente pelo cursor (usa a propriedade `translate`, não briga com o :active). */
function magnetic() {
  if (!finePointer) return
  document.querySelectorAll<HTMLElement>('.btn').forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const r = btn.getBoundingClientRect()
      const x = (e.clientX - (r.left + r.width / 2)) * 0.22
      const y = (e.clientY - (r.top + r.height / 2)) * 0.3
      gsap.to(btn, { '--mx': `${x}px`, '--my': `${y}px`, duration: 0.5, ease: 'power3.out', overwrite: 'auto' })
    })
    btn.addEventListener('pointerleave', () => {
      gsap.to(btn, { '--mx': '0px', '--my': '0px', duration: 0.8, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' })
    })
  })
}

function progressBar() {
  const bar = document.querySelector<HTMLElement>('[data-scroll-progress]')
  if (!bar) return
  gsap.fromTo(
    bar,
    { scaleX: 0 },
    { scaleX: 1, ease: 'none', scrollTrigger: { trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true } },
  )
}
