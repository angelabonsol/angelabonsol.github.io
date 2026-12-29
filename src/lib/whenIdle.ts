/** Runs work once the page has loaded and the browser has nothing urgent to do. */
export function whenIdle(work: () => void): void {
  const wait = () => {
    // Safari has no requestIdleCallback in some versions.
    if ("requestIdleCallback" in window) window.requestIdleCallback(work, { timeout: 2000 });
    else setTimeout(work, 200);
  };
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
}
