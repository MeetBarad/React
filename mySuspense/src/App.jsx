import { Suspense } from 'react'

import MyFruits from './fruits'
function App() {

  return (
    <div>
      <Suspense fallback={<div>Loading...</div>}>
      <MyFruits></MyFruits>
      </Suspense>
    </div>
  )
}

export default App
