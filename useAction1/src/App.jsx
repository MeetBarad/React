
import { useActionState } from "react";

async function increment(prevCount) {
  await new Promise(resolve => setTimeout(resolve, 1000));

  return prevCount + 1;
}

function App() {
  const [count, formAction, isPending] = useActionState(
    increment,
    0
  );

  return (
    <form action={formAction}>
      <p>Count: {count}</p>

      <button disabled={isPending}>
        {isPending ? "Incrementing..." : "Increment"}
      </button>
    </form>
  );
}

export default App;
