import React, { useEffect, useRef, useState } from "react";
import "./Map.css";

export default function Map() {
  const ref = useRef();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setShow(true);
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className={`map-container ${show ? "show" : ""}`}>
      <h2>VISIT US</h2>
      <iframe
        title="SmartLife Location"
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7928.10900718155!2d55.247575!3d25.156623!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6900088eeb01%3A0x3c4d778864cf9d10!2sSMART%20LIFE%20Foundation%20(Alquoz%20office)!5e1!3m2!1sen!2sae!4v1759884172022!5m2!1sen!2sae"
        width="100%"
        height="300"
        style={{ border: 0, borderRadius: "8px" }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </section>
  );
}
