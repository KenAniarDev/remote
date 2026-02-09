import { useState } from "react";
import Send from "./Send.tsx";
import Receive from "./Receive.tsx";
import Wrapper from "./Wrapper";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Wrapper>
      <h1 className="text-2xl text-primary-400">Remote Application</h1>;
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <Send />
      <Receive />
    </Wrapper>
  );
}

export default App;
