import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
          {/* Navigation Links */}
          <nav className="w-full md:w-auto mb-6 md:mb-0">
            <ul className="flex flex-wrap justify-center md:justify-start gap-6 md:gap-8">
              <li>
                <a
                  href="#about"
                  className="hover:underline text-sm md:text-base transition-colors duration-200 hover:text-blue-400"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#services"
                  className="hover:underline text-sm md:text-base transition-colors duration-200 hover:text-blue-400"
                >
                  Services
                </a>
              </li>
              <li>
                <a
                  href="#goals"
                  className="hover:underline text-sm md:text-base transition-colors duration-200 hover:text-blue-400"
                >
                  Goals
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="hover:underline text-sm md:text-base transition-colors duration-200 hover:text-blue-400"
                >
                  Contact
                </a>
              </li>
            </ul>
          </nav>

          {/* Social Media Icons */}
          <div className="flex items-center justify-center space-x-6 mb-6 md:mb-0">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="transform hover:scale-110 transition-transform duration-200"
            >
              <svg
                className="w-6 h-6 fill-current hover:text-blue-400"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24h-1.918c-1.504 0-1.796.715-1.796 1.763v2.31h3.59l-.467 3.622h-3.123V24h6.116c.73 0 1.324-.593 1.324-1.324V1.325C24 .593 23.407 0 22.675 0z" />
              </svg>
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Twitter"
            >
              <svg
                className="w-6 h-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M24 4.557a9.83 9.83 0 01-2.828.775 4.932 4.932 0 002.165-2.724 9.864 9.864 0 01-3.127 1.195 4.92 4.92 0 00-8.384 4.482A13.978 13.978 0 011.671 3.149a4.92 4.92 0 001.523 6.573 4.903 4.903 0 01-2.229-.616c-.054 2.281 1.581 4.415 3.949 4.89a4.935 4.935 0 01-2.224.085 4.928 4.928 0 004.604 3.417A9.867 9.867 0 010 21.543a13.94 13.94 0 007.548 2.212c9.142 0 14.307-7.721 13.995-14.646A9.936 9.936 0 0024 4.557z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              <svg
                className="w-6 h-6 fill-current"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <path d="M22.23 0H1.77C.792 0 0 .774 0 1.727v20.545C0 23.226.792 24 1.77 24h20.46c.978 0 1.77-.774 1.77-1.727V1.727C24 .774 23.208 0 22.23 0zM7.12 20.452H3.56V9h3.56v11.452zM5.34 7.452a2.07 2.07 0 110-4.14 2.07 2.07 0 010 4.14zm15.112 13H16.89v-5.604c0-1.337-.027-3.06-1.865-3.06-1.865 0-2.15 1.46-2.15 2.967v5.697h-3.56V9h3.415v1.561h.05c.475-.9 1.637-1.847 3.37-1.847 3.6 0 4.27 2.37 4.27 5.455v6.283z" />
              </svg>
            </a>
          </div>

          {/* Copyright */}
          <div className="text-sm text-center md:text-right">
            <p className="text-gray-400">
              &copy; {new Date().getFullYear()} CTTS.
            </p>
            <p className="text-gray-400 mt-1">All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
