import Increment from "./Increment";
import Decrement from "./Decrement";

function Button({ setCount }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        gap: "10px",
      }}
    >
      <Increment setCount={setCount} />
      <Decrement setCount={setCount} />
    </div>
  );
}

export default Button;