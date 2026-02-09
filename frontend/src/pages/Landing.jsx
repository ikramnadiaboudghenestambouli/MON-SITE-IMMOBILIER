import React from "react";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Landing = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <section style={{ padding: "2rem", textAlign: "center" }}>
        <h2>Découvrez nos biens immobiliers</h2>
        <p>
          Gérez vos annonces, vos réservations et vos validations en toute
          simplicité grâce à notre plateforme.
        </p>
        <button
          style={{
            padding: "1rem 2rem",
            marginTop: "1rem",
            backgroundColor: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }}
        >
          Commencer
        </button>
      </section>
      <Footer />
    </>
  );
};

export default Landing;
