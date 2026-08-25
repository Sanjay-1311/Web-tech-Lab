import React from "react";


function Increment({ setCount }) {
  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <button
      onClick={handleIncrement}
      style={{
        backgroundColor: "green",
        color: "white",
        border: "none",
        padding: "6px 10px",
        fontSize: "16px",
        cursor: "pointer",
      }}
    >
      Increment
    </button>
  );
}

export default Increment;