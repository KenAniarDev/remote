import { useState } from "react";
import Wrapper from "./Wrapper";
import { Button } from "./components/ui/button";

const Receive = () => {
  const [count, setCount] = useState(0);
  return (
    <Wrapper>
      {count}
      <Button onClick={() => setCount(count + 1)}>Increment</Button>
      <div className="text-[17px] text-primary font-mono">
        This is Remote-1 Receive Component
      </div>
    </Wrapper>
  );
};

export default Receive;
