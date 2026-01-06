import React from "react";

const Contact = () => {
  return (
    <section className="w-full py-14 px-4 md:px-10 bg-gray-50">
      {/* Heading */}
      <div className="text-center max-w-xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-semibold text-gray-800">
          Contact Us
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Get in touch with us for car rentals, support, or business inquiries.
        </p>
      </div>

      {/* Content */}
      <div className="max-w-5xl mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Phone */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
            📞
          </div>
          <h3 className="text-lg font-medium text-gray-700">Phone</h3>
          <p className="text-sm text-gray-500 mt-2">
            <a href="tel:8357958170" className="block hover:text-primary">
              +91 83579 58170
            </a>
            <a href="tel:9516415020" className="block hover:text-primary">
              +91 95164 15020
            </a>
          </p>
        </div>

        {/* Email */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
            ✉️
          </div>
          <h3 className="text-lg font-medium text-gray-700">Email</h3>
          <p className="text-sm text-gray-500 mt-2 break-all">
            <a
              href="mailto:aishwarygoswami7@gmail.com"
              className="block hover:text-primary"
            >
              aishwarygoswami7@gmail.com
            </a>
            <a
              href="mailto:aishwaryg879@gmail.com"
              className="block hover:text-primary"
            >
              aishwaryg879@gmail.com
            </a>
          </p>
        </div>

        {/* Address */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center hover:shadow-md transition">
          <div className="w-12 h-12 mx-auto mb-4 flex items-center justify-center rounded-full bg-indigo-50">
            📍
          </div>
          <h3 className="text-lg font-medium text-gray-700">Office Address</h3>
          <p className="text-sm text-gray-500 mt-2">
            <a
              href="https://maps.app.goo.gl/Q4HmZ7ryPJ6j9a6N9"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-primary"
            >
              Sagar, Madhya Pradesh
            </a>
            <a
              href="https://maps.app.goo.gl/YDApTALpnk8YBkov5"
              target="_blank"
              rel="noreferrer"
              className="block hover:text-primary"
            >
              Secondary Office Location
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
