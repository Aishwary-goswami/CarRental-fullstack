import React from "react";

const Services = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-14">
      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-semibold text-center">
        Our Services
      </h2>
      <p className="text-sm md:text-base text-slate-500 text-center max-w-md mx-auto mt-2">
        We offer flexible, reliable, and affordable car rental services tailored
        for every journey.
      </p>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        <ServiceCard
          title="Self-Drive Rentals"
          desc="Rent cars for personal use with complete freedom and privacy."
          icon="🚗"
        />
        <ServiceCard
          title="Hourly & Daily Booking"
          desc="Book vehicles for a few hours or multiple days at affordable rates."
          icon="⏱️"
        />
        <ServiceCard
          title="Luxury & Premium Cars"
          desc="Experience premium and luxury vehicles for special occasions."
          icon="✨"
        />
        <ServiceCard
          title="Airport Pickup & Drop"
          desc="On-time airport transfers with clean and well-maintained cars."
          icon="✈️"
        />
        <ServiceCard
          title="Corporate Rentals"
          desc="Reliable car rental solutions for businesses and corporate travel."
          icon="🏢"
        />
        <ServiceCard
          title="24/7 Customer Support"
          desc="Our support team is always available to assist you anytime."
          icon="📞"
        />
      </div>
    </div>
  );
};

const ServiceCard = ({ title, desc, icon }) => {
  return (
    <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-all">
      <div className="text-3xl mb-3">{icon}</div>
      <h3 className="text-lg font-medium text-slate-700">{title}</h3>
      <p className="text-sm text-slate-500 mt-1">{desc}</p>
    </div>
  );
};

export default Services;
