import { useEffect, useState } from "react";

type TooltipState = { text: string; left: number; top: number; above: boolean };

const TOOLTIP_DELAY_MS = 2000;
const TARGET_SELECTOR = "a[href], button:not(:disabled), [role='button'], input:not([type='hidden']), textarea, select";

function labelFor(target: HTMLElement, title: string | null) {
  return (
    title ||
    target.getAttribute("aria-label") ||
    target.getAttribute("data-tooltip") ||
    (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement
      ? target.placeholder
      : "") ||
    target.innerText?.replace(/\s+/g, " ").trim() ||
    ""
  ).slice(0, 100);
}

export default function SiteTooltips() {
  const [tooltip, setTooltip] = useState<TooltipState | null>(null);

  useEffect(() => {
    let activeTarget: HTMLElement | null = null;
    let timer: number | undefined;
    let savedTitle: string | null = null;

    const hide = () => {
      if (timer !== undefined) window.clearTimeout(timer);
      timer = undefined;
      setTooltip(null);
      if (activeTarget && savedTitle !== null) activeTarget.setAttribute("title", savedTitle);
      activeTarget = null;
      savedTitle = null;
    };

    const showAfterDelay = (target: HTMLElement) => {
      if (target.closest("[data-tooltip='off']") || activeTarget === target) return;
      hide();

      savedTitle = target.getAttribute("title");
      const text = labelFor(target, savedTitle);
      if (!text) {
        savedTitle = null;
        return;
      }

      if (savedTitle !== null) target.removeAttribute("title");
      activeTarget = target;
      timer = window.setTimeout(() => {
        if (activeTarget !== target) return;
        const rect = target.getBoundingClientRect();
        const above = rect.bottom + 40 > window.innerHeight;
        setTooltip({
          text,
          left: Math.min(Math.max(rect.left + rect.width / 2, 12), window.innerWidth - 12),
          top: above ? rect.top - 8 : rect.bottom + 8,
          above,
        });
      }, TOOLTIP_DELAY_MS);
    };

    const findTarget = (event: Event) => {
      const origin = event.target;
      return origin instanceof Element ? origin.closest<HTMLElement>(TARGET_SELECTOR) : null;
    };

    const onPointerOver = (event: PointerEvent) => {
      const target = findTarget(event);
      if (!target || (event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) return;
      showAfterDelay(target);
    };
    const onPointerOut = (event: PointerEvent) => {
      const target = findTarget(event);
      if (target && target === activeTarget && !(event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) hide();
    };
    const onFocusIn = (event: FocusEvent) => {
      const target = findTarget(event);
      if (target) showAfterDelay(target);
    };
    const onFocusOut = (event: FocusEvent) => {
      const target = findTarget(event);
      if (target && target === activeTarget && !(event.relatedTarget instanceof Node && target.contains(event.relatedTarget))) hide();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") hide();
    };

    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("pointerout", onPointerOut);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    window.addEventListener("scroll", hide, true);
    window.addEventListener("resize", hide);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      hide();
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
      window.removeEventListener("scroll", hide, true);
      window.removeEventListener("resize", hide);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  if (!tooltip) return null;
  return (
    <div
      role="tooltip"
      aria-hidden="true"
      className="pointer-events-none fixed z-[100] rounded-md px-2.5 py-1.5 text-xs shadow-lg"
      style={{
        left: tooltip.left,
        top: tooltip.top,
        transform: tooltip.above ? "translate(-50%, -100%)" : "translate(-50%, 0)",
        background: "var(--ink)",
        color: "var(--paper)",
        maxWidth: "calc(100vw - 24px)",
      }}
    >
      {tooltip.text}
    </div>
  );
}
