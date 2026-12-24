import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/+esm";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.12.5/ScrollTrigger/+esm";
import Lenis from "https://cdn.jsdelivr.net/npm/lenis@1.1.20/+esm";
import { animate, hover, inView } from "https://cdn.jsdelivr.net/npm/motion@12.0.0/+esm";

gsap.registerPlugin(ScrollTrigger);

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const letterStage = document.getElementById("letter-stage");
const initializedCards = new WeakSet();

if (!prefersReducedMotion) {
  const lenis = new Lenis({ smoothWheel: true, anchors: true });
  window.lenis = lenis;
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

function splitHeadingIntoWords(heading) {
  if (heading.dataset.wordRevealReady) return;

  const label = heading.textContent.trim();
  const walker = document.createTreeWalker(heading, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  while (walker.nextNode()) {
    if (walker.currentNode.textContent.trim()) textNodes.push(walker.currentNode);
  }

  textNodes.forEach((textNode) => {
    const fragment = document.createDocumentFragment();
    textNode.textContent.split(/(\s+)/).forEach((part) => {
      if (!part || /^\s+$/.test(part)) {
        fragment.appendChild(document.createTextNode(part));
        return;
      }

      const word = document.createElement("span");
      word.className = "gsap-word";
      word.setAttribute("aria-hidden", "true");
      word.textContent = part;
      fragment.appendChild(word);
    });
    textNode.replaceWith(fragment);
  });

  heading.setAttribute("aria-label", label);
  heading.dataset.wordRevealReady = "true";
}

function animateHeadings() {
  const headings = document.querySelectorAll(
    ".stage-banner .banner-title, .section-heading h3, .track-title, .cake-card > h3, .lantern-card > h3"
  );

  headings.forEach((heading) => {
    if (heading.dataset.wordRevealReady) return;
    splitHeadingIntoWords(heading);
    const words = heading.querySelectorAll(".gsap-word");

    if (!words.length) return;

    gsap.fromTo(
      words,
      { autoAlpha: 0, yPercent: 70, filter: "blur(7px)" },
      {
        autoAlpha: 1,
        yPercent: 0,
        filter: "blur(0px)",
        duration: 0.65,
        stagger: 0.065,
        ease: "power3.out",
        scrollTrigger: {
          trigger: heading,
          start: "top 82%",
          once: true
        }
      }
    );
  });
}

function cardRestingPose(card) {
  if (window.matchMedia("(max-width: 740px)").matches) {
    return { y: 0, rotate: 0, transform: "translateY(0px) rotate(0deg) scale(1)" };
  }
  if (card.classList.contains("tilt-left")) {
    return { y: 0, rotate: -2.5, transform: "translateY(0px) rotate(-2.5deg) scale(1)" };
  }
  if (card.classList.contains("tilt-center")) {
    return { y: -6, rotate: 1, transform: "translateY(-6px) rotate(1deg) scale(1)" };
  }
  if (card.classList.contains("tilt-right")) {
    return { y: 0, rotate: 2.5, transform: "translateY(0px) rotate(2.5deg) scale(1)" };
  }
  return { y: 0, rotate: 0, transform: "translateY(0px) rotate(0deg) scale(1)" };
}

function animateCards() {
  const cards = document.querySelectorAll(
    ".soundtrack-card, .letter-card, .wish-card, .polaroid, .mini-env-card, .cake-card, .lantern-card"
  );

  cards.forEach((card) => {
    if (initializedCards.has(card)) return;
    initializedCards.add(card);

    const restingPose = cardRestingPose(card);
    const restingShadow = getComputedStyle(card).boxShadow;
    const delay = Array.from(card.parentElement.children).indexOf(card) * 0.11;
    let hasEntered = false;

    inView(card, () => {
      if (hasEntered) return;
      hasEntered = true;
      animate(
        card,
        {
          opacity: [0, 1],
          transform: [
            `translateY(${restingPose.y + 26}px) rotate(${restingPose.rotate - 2}deg) scale(0.96)`,
            restingPose.transform
          ]
        },
        { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }
      );
    });

    hover(card, (element) => {
      const isSmallCard = element.matches(".wish-card, .polaroid, .mini-env-card");
      animate(
        element,
        {
          transform: `translateY(${restingPose.y - (isSmallCard ? 6 : 3)}px) rotate(0deg) scale(${isSmallCard ? 1.03 : 1.012})`,
          boxShadow: "0 26px 46px -16px rgba(45, 11, 18, 0.32)"
        },
        { duration: 0.24, ease: "ease-out" }
      );

      return () => {
        animate(
          element,
          {
            transform: restingPose.transform,
            boxShadow: restingShadow
          },
          { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
        );
      };
    });
  });
}

function setupScrollEffects() {
  if (prefersReducedMotion || letterStage.hidden) return;
  animateHeadings();
  animateCards();
  requestAnimationFrame(() => ScrollTrigger.refresh());
}

const stageObserver = new MutationObserver(setupScrollEffects);
stageObserver.observe(letterStage, { attributes: true, attributeFilter: ["hidden"] });
setupScrollEffects();
