import Header from "@/components/Header";
import React from "react";

function Home() {
  return (
    <>
      <Header />

      <div className="bg-blue min-h-screen flex items-center justify-center">
        <div
          style={{ fontFamily: "Supreme, sans-serif" }}
          className="flex flex-col items-center text-white font-bold text-[clamp(3rem,8vw,9rem)] leading-[0.95] text-center"
        >
          <h1 className="me-150" >HEY, I'M</h1>
          <h1  className="me-80">AMGITH </h1>
          <h1 className="ms-20" >SHAJI</h1>
        </div>
      </div>
    </>
  );
}

export default Home;
