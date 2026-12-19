import * as v from "valibot";

declare global {
  interface DocumentEventMap {
    "yt-page-data-fetched": CustomEvent<unknown>;
  }
}

const LiveChatRendererSchema = v.object({
  initialDisplayState: v.picklist([
    "LIVE_CHAT_DISPLAY_STATE_EXPANDED",
    "LIVE_CHAT_DISPLAY_STATE_COLLAPSED",
  ]),
});

const PageDataDetailSchema = v.object({
  pageData: v.object({
    page: v.literal("watch"),
    response: v.object({
      contents: v.object({
        twoColumnWatchNextResults: v.object({
          conversationBar: v.object({
            liveChatRenderer: LiveChatRendererSchema,
          }),
        }),
      }),
    }),
  }),
});

type LiveChatRenderer = v.InferOutput<typeof LiveChatRendererSchema>;

type Unsubscribe = () => void;

export function onLiveChatRendererReady(
  callback: (liveChatRenderer: LiveChatRenderer) => void,
): Unsubscribe {
  const listener = (ev: CustomEvent<unknown>) => {
    if (!v.is(PageDataDetailSchema, ev.detail)) {
      return;
    }

    const { liveChatRenderer } =
      ev.detail.pageData.response.contents.twoColumnWatchNextResults
        .conversationBar;
    callback(liveChatRenderer);
  };

  document.addEventListener("yt-page-data-fetched", listener);

  return () => {
    document.removeEventListener("yt-page-data-fetched", listener);
  };
}
