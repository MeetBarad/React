import { Suspense } from 'react';
import './App.css';
import Student from './Student';

function App() {
  return (
    <>
      <Suspense fallback={<h2> Loading Student Details...</h2>}>
        <Student></Student>
      </Suspense>
    </>
  );
}

export default App;
