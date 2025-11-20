"use client";

import React from "react";

interface CellProps {
  color: string;
  isShadow?: boolean;
}

const Cell = ({ color, isShadow = false }: CellProps) => {
  const style: React.CSSProperties = {
    width: 30,
    height: 30,
    backgroundColor: color,
    border: "1px solid #222",
    boxSizing: "border-box",
    boxShadow: isShadow ? `0 0 10px ${color}` : undefined,
    borderRadius: 3,
  };

  return <div style={style} />;
};

export default Cell;
