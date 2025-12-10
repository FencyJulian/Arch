import React from 'react';
import { FaInstagram, FaLinkedin, FaFacebook } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          ARCHI<span className="logo-accent">DESIGN</span>
        </div>
        
        <div className="footer-links">
          <a href="#hero">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
        
        <div className="footer-socials">
          <a href="#"><FaInstagram /></a>
          <a href="#"><FaLinkedin /></a>
          <a href="#"><FaFacebook /></a>
        </div>
        
        <div className="footer-copyright">
          &copy; {new Date().getFullYear()} ArchiDesign. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
