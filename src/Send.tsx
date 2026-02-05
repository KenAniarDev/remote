import { useState } from "react";

const Send = () => {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>Send Count: {count}</button>
      <div>This is Remote-1 Send Component</div>
    </>
  );
};

export default Send;
