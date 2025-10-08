import { useMemo, useState } from "react";
import "./App.css";
import Buttons from "./assets/Buttons";

function App() {
  const [count, setCount] = useState(0);
  const users = { name: "Kamoliddin", age: 25 };

  console.log("dddd");
  

  return (
    <div>
      <span>{count}</span>
      <button onClick={() => setCount((prev) => prev + 1)}>++++</button>
      <button onClick={() => setCount((prev) => prev - 1)}>----</button>
      <Buttons name={useMemo(() => users, [])} />
    </div>
  );
}

export default App;
