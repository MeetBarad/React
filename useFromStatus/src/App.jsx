import { useFormStatus } from 'react-dom';
import './App.css';

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Submitting...' : 'Submit'}
    </button>
  );
}

function App() {
  async function handleFormAction(formData) {
    await new Promise(resolve => setTimeout(resolve, 2000));

    alert(`Submitted: ${formData.get('username')}`);
  }

  return (
    <form action={handleFormAction}>
      <input
        type="text"
        name="username"
        placeholder="Enter Name"
        required
      />
      <br></br>

      <SubmitButton />
    </form>
  );
}

export default App;