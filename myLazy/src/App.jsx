import { Suspense,lazy } from 'react';

const Cars=lazy(()=>import('./cars'));
function App() {

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
      <Cars></Cars>
      </Suspense>
    </div>
  );
}

export default App
