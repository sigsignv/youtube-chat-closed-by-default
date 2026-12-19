import { defineUnlistedScript } from "#imports";
import { onLiveChatRendererReady } from "~/utils/events";

export default defineUnlistedScript(async () => {
  const script = document.currentScript;
  if (!script) {
    throw new Error("Script element not found");
  }

  let closedByDefault = true;

  const handler = (event: Event) => {
    if (event instanceof CustomEvent && typeof event.detail === "boolean") {
      closedByDefault = event.detail;
    }
  };
  script.addEventListener("extension:closedByDefault", handler);

  const dispose = onLiveChatRendererReady((r) => {
    r.initialDisplayState = closedByDefault
      ? "LIVE_CHAT_DISPLAY_STATE_COLLAPSED"
      : "LIVE_CHAT_DISPLAY_STATE_EXPANDED";
  });

  const shutdown = () => {
    dispose();
    script.removeEventListener("extension:closedByDefault", handler);
  };

  script.addEventListener("extension:shutdown", shutdown, { once: true });
});
