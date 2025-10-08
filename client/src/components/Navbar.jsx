import React from "react";
import "./Navbar.css";

const links = [
  { name: "Home", url: "https://smartlifefoundation.org", newTab: false },
  { name: "About", url: "https://smartlifefoundation.org/about", newTab: false },
  { name: "Projects", url: "https://smartlifefoundation.org/projects", newTab: false },
  { name: "Jobs", url: "https://smart-jobs.org", newTab: true },
  { name: "Shops", url: "https://erp.smartlifefoundation.org/shop", newTab: true },
  { name: "Contact", url: window.location.href, newTab: false }, 
];

const authLinks = [
  { name: "LOGIN", url: "https://erp.smartlifefoundation.org/web/login", newTab: true },
  { name: "SIGNUP", url: "https://erp.smartlifefoundation.org/web/signup", newTab: true },
];

export default function Navbar() {
  return (
    <nav className="navbar">
      <a href="https://smartlifefoundation.org" className="logo-link" >
        <div className="logo">
          <img src="/logo.png" alt="SmartLife Logo" />
          <span>SmartLife Foundation</span>
        </div>
      </a>

      <ul className="nav-links center-links">
        {links.map(({ name, url, newTab }) => (
          <li key={name}>
            <a href={url} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
              {name}
            </a>
          </li>
        ))}
      </ul>

      <ul className="nav-links right-links">
        {authLinks.map(({ name, url, newTab }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}


