import React from "react";

function InfoSection() {
  return (
    <div className="bg-gray-100 py-10">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
        
        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-2">Fast Delivery</h3>
          <p className="text-sm text-gray-600">
            Get your products delivered quickly.
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-2">Secure Payments</h3>
          <p className="text-sm text-gray-600">
            Safe and trusted payment options.
          </p>
        </div>

        <div className="bg-white p-6 rounded shadow">
          <h3 className="font-bold mb-2">24/7 Support</h3>
          <p className="text-sm text-gray-600">
            We are always here to help you.
          </p>
        </div>

      </div>
    </div>
  );
}

export default InfoSection;
