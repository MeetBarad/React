import { ErrorBoundary } from "react-error-boundary";
import Student from "./Student.jsx";
import ErrorFallback from "./ErrorFallback";

function Header() {
  return <h1>Student Management System</h1>;
}

function Footer() {
  return <h3>Thank You!</h3>;
}

function App() {
  return (
    <>
      <Header />

      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <Student />
      </ErrorBoundary>

      <Footer />
    </>
  );
}

export default App;
