import { useSelector, useDispatch } from "react-redux";

import {increment,decrement,reset,} from "./CounterSlice";

function App() {
  const count = useSelector((state) => state.counter.count);

  const dispatch = useDispatch();

  return (
    <div>
      <h1>Redux Toolkit Counter</h1>

      <h2>Count: {count}</h2>

      <button onClick={() => dispatch(increment())}>Increment</button><br />

      <button onClick={() => dispatch(decrement())}>Decrement</button><br />

      <button onClick={() => dispatch(reset())}>Reset</button>

      
    </div>
  );
}

export default App;