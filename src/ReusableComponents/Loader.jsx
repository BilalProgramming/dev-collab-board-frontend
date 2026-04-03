// src/components/ui/FullScreenLoader.jsx
import React from "react"
import { ThreeDots } from "react-loader-spinner" // lightweight loader library

const Loader = ({ color = "#080908ff", height = 80, width = 80 }) => {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "rgba(255, 255, 255, 0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 9999,
      }}
    >
      <ThreeDots
        height={height}
        width={width}
        radius="9"
        color={color}
        ariaLabel="three-dots-loading"
        visible={true}
      />
    </div>
  )
}

export default Loader