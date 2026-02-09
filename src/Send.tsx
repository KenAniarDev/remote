import { useState } from "react";
import Wrapper from "./Wrapper";

const Send = () => {
  const [count, setCount] = useState(0);

  return (
    <Wrapper>
      <button onClick={() => setCount(count + 1)}>Send Count: {count}</button>
      <div className="text-2xl text-primary-400">
        This is Remote-1 Send Component
      </div>
    </Wrapper>
  );
};

export default Send;
