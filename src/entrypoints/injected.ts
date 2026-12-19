import { defineUnlistedScript } from "#imports";
import { onLiveChatRendererReady } from "~/utils/events";

export default defineUnlistedScript(() => {
  const script = document.currentScript;
  if (!script) {
    return;
  }

  let closedByDefault = true;

  const sync = (event: Event) => {
    if (event instanceof CustomEvent && typeof event.detail === "boolean") {
      closedByDefault = event.detail;
    }
  };
  script.addEventListener("sync", sync);

  const unsubscribe = onLiveChatRendererReady((r) => {
    r.initialDisplayState = closedByDefault
      ? "LIVE_CHAT_DISPLAY_STATE_COLLAPSED"
      : "LIVE_CHAT_DISPLAY_STATE_EXPANDED";
  });

  const exit = () => {
    unsubscribe();
    script.removeEventListener("sync", sync);
  };
  script.addEventListener("exit", exit, { once: true });
});
