import { useState } from "react";
import Display from "./Display";
import Button_Section from "./Button_Section";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div
      style={{
        width: "350px",
        margin: "40px auto",
        textAlign: "center",
      }}
    >
      <Display count={count} />

      <Button_Section setCount={setCount} />
    </div>
  );
}

export default App;