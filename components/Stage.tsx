"use client";

import React from "react";
import Cell from "./Cell";

interface StageProps {
  stage: string[][];
}

const Stage = ({ stage }: StageProps) => {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateRows: `repeat(${stage.length}, 30px)`,
        gridTemplateColumns: `repeat(${stage[0].length}, 30px)`,
        gap: 2,
        backgroundColor: "#111",
        padding: 10,
        border: "4px solid #333",
        borderRadius: 8,
      }}
    >
      {stage.map((row, y) =>
        row.map((color, x) => <Cell key={`${y}-${x}`} color={color} />)
      )}
    </div>
  );
};

export default Stage;
