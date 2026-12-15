
import { useActionState } from "react";

async function loginAction(previousState, formData) {
  const email = formData.get("email");
  const password = formData.get("password");

  if (!email || !password) {
    return { error: "All fields are required" };
  }

  return { success: "Login successful!" };
}

function App() {
  const [state, formAction, isPending] = useActionState(
    loginAction,
    null
  );

  return (
    <div>
      <h2>Login Form</h2>

      <form action={formAction}>
        <input
          type="email"
          name="email"
          placeholder="Enter email"
        />

        <br /><br />

        <input
          type="password"
          name="password"
          placeholder="Enter password"
        />

        <br /><br />

        <button type="submit" disabled={isPending}>
          {isPending ? "Logging in..." : "Login"}
        </button>

        {state?.error && <p style={{ color: "red" }}>
          {state.error}
        </p>}

        {state?.success && <p style={{ color: "green" }}>
          {state.success}
        </p>}
      </form>
    </div>
  );
}

export default App;
