import { createSignal, onMount } from "solid-js";
import { closedByDefaultStorage } from "~/utils/storage";

export default function App() {
  const [closedByDefault, setClosedByDefault] = createSignal(true);

  onMount(async () => {
    closedByDefaultStorage.watch((newValue) => {
      setClosedByDefault(newValue);
    });

    setClosedByDefault(await closedByDefaultStorage.getValue());
  });

  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={closedByDefault()}
          onChange={(e) =>
            closedByDefaultStorage.setValue(e.currentTarget.checked)
          }
        />
        Start closed
      </label>
    </div>
  );
}
