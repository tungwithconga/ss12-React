// ColorBox.tsx
import React from "react";

interface ColorBoxProps {
  color: string;
}

const ColorBox: React.FC<ColorBoxProps> = ({ color }) => {
  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <div
        style={{
          width: "200px",
          height: "200px",
          backgroundColor: color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
          fontWeight: "bold",
        }}
      >
        Box
      </div>
      <p
        style={{
          marginTop: "10px",
          border: "1px solid #ccc",
          padding: "5px 10px",
          display: "inline-block",
          borderRadius: "4px",
        }}
      >
        {color}
      </p>
    </div>
  );
};

export default ColorBox;
