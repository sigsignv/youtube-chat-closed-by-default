import { createSignal, onCleanup, onMount } from "solid-js";
import { closedByDefaultStorage } from "~/utils/storage";

export default function App() {
  const [closedByDefault, setClosedByDefault] = createSignal(true);

  onMount(async () => {
    const unwatch = closedByDefaultStorage.watch(setClosedByDefault);
    onCleanup(unwatch);

    setClosedByDefault(await closedByDefaultStorage.getValue());
  });

  return (
    <>
      <label>
        <input
          type="checkbox"
          aria-describedby="chat-description"
          checked={closedByDefault()}
          onChange={(e) =>
            closedByDefaultStorage.setValue(e.currentTarget.checked)
          }
        />
        Start with live chat closed
      </label>
      <p id="chat-description">When unchecked, live chat starts open.</p>
    </>
  );
}
