import './App.css'
import ErrorBoundary from "./ErrorBoundary";
import BuggyComponent from "./BuggyComponent";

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

      <ErrorBoundary>
        <BuggyComponent />
      </ErrorBoundary>

      <Footer />
    </>
  )
}

export default App;
