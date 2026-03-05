import React from "react";

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-12">
      <div className="container mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        <div>
          <h3 className="text-white font-bold mb-2">Casri Shop</h3>
          <p className="text-sm">
            Your trusted online shopping platform for quality products.
          </p>
        </div>

        <div>
          <h3 className="text-white font-bold mb-2">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>About Us</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
            <li>Terms & Conditions</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-bold mb-2">Contact</h3>
          <p className="text-sm">Email: support@casri.com</p>
          <p className="text-sm">Phone:0720041789</p>
        </div>

      </div>

      <div className="text-center text-sm border-t border-gray-700 py-4">
        © {new Date().getFullYear()} Casri Shop. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
