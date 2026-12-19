import { defineContentScript, injectScript } from "#imports";
import { closedByDefaultStorage } from "~/utils/storage";

export default defineContentScript({
  matches: ["https://www.youtube.com/*"],
  runAt: "document_start",
  allFrames: false,

  async main(ctx) {
    const { script } = await injectScript("/injected.js");

    const sync = (value: boolean) => {
      script.dispatchEvent(new CustomEvent("sync", { detail: value }));
    };

    const unwatch = closedByDefaultStorage.watch(sync);

    ctx.onInvalidated(() => {
      unwatch();
      script.dispatchEvent(new Event("exit"));
    });

    sync(await closedByDefaultStorage.getValue());
  },
});
