import { useState } from "react";
import Send from "./Send.tsx";
import Receive from "./Receive.tsx";
import Wrapper from "./Wrapper";
import { Button } from "@/components/ui/button";

function App() {
  const [count, setCount] = useState(0);

  return (
    <Wrapper>
      <h1 className="text-2xl text-primary-400">Remote Application</h1>;
      <p>Count: {count}</p>
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
      <Send />
      <Receive />
    </Wrapper>
  );
}

export default App;
