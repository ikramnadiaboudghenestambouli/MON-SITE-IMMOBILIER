import React from "react";

const Hero = () => {
  return (
    <header
      style={{
        background: "url('/hero.jpg') center/cover no-repeat",
        height: "70vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "white",
        textShadow: "2px 2px 4px rgba(0,0,0,0.7)"
      }}
    >
      <div style={{ textAlign: "center" }}>
        <h1>Bienvenue sur Mon Site Immobilier</h1>
        <p>La solution moderne pour gérer vos biens</p>
      </div>
    </header>
  );
};

export default Hero;
