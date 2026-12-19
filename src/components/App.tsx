import { createSignal, onMount } from "solid-js";
import { liveChatBehaviorStorage } from "~/utils/storage";

export default function App() {
  const [closedByDefault, setClosedByDefault] = createSignal(true);

  onMount(async () => {
    liveChatBehaviorStorage.watch((newValue) => {
      setClosedByDefault(newValue === "forceCollapsed");
    });

    const behavior = await liveChatBehaviorStorage.getValue();
    setClosedByDefault(behavior === "forceCollapsed");
  });

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={closedByDefault()}
          onChange={(e) =>
            liveChatBehaviorStorage.setValue(
              e.currentTarget.checked ? "forceCollapsed" : "forceExpanded",
            )
          }
        />
        Start closed
      </label>
    </div>
  );
}
