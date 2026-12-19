import { defineContentScript, injectScript } from "#imports";
import { closedByDefaultStorage } from "~/utils/storage";

export default defineContentScript({
  matches: ["https://www.youtube.com/*"],
  runAt: "document_start",
  allFrames: false,

  async main(ctx) {
    const { script } = await injectScript("/injected.js", {
      modifyScript: (script) => {
        const unwatch = closedByDefaultStorage.watch((newValue) => {
          script.dispatchEvent(
            new CustomEvent("sync", {
              detail: newValue,
            }),
          );
        });
        ctx.onInvalidated(unwatch);
      },
    });

    const closedByDefault = await closedByDefaultStorage.getValue();
    script.dispatchEvent(
      new CustomEvent("sync", {
        detail: closedByDefault,
      }),
    );

    ctx.onInvalidated(() => {
      script.dispatchEvent(new Event("exit"));
    });
  },
});
