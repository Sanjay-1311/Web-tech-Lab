import React from "react";

function Decrement({ setCount }) {
  const handleDecrement = () => {
    setCount((prevCount) => prevCount - 1);
  };

  return (
    <button
      onClick={handleDecrement}
      style={{
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "6px 10px",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      Decrement
    </button>
  );
}

export default Decrement;