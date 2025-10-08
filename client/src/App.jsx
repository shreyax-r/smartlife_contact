import React from "react";
import Navbar from "./components/Navbar";
import ContactInfo from "./components/ContactInfo";
import Map from "./components/Map";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import ContactHeader from "./components/ContactHeader";


function App() {
  return (
    <>
    <Navbar />
    <ContactHeader />
      <main style={{ maxWidth: "900px", margin: "auto", padding: "1rem" }}>
        <ContactInfo />
        <Map />
        <div id = "contact"><ContactForm /></div>
      </main>
      <Footer />
    </>
  );
}

export default App;
