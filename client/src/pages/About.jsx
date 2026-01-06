import React from 'react';

const About = () => {
  return (
    <div className="px-4 py-10 md:py-20 max-w-6xl mx-auto font-poppins">
      <h1 className="text-3xl md:text-4xl font-semibold text-center">
        About Our Car Rental App
      </h1>
      <p className="text-sm md:text-base text-slate-500 text-center mt-2 max-w-md mx-auto">
        Book cars quickly, safely, and conveniently with our smart car rental platform. Transparent pricing, easy booking, and reliable vehicles.
      </p>

      <div className="flex flex-col md:flex-row items-center justify-center gap-8 mt-10">
        <img
          className="max-w-sm w-full rounded-xl h-auto object-cover"
          src="https://imgs.search.brave.com/DcnYX_ALHBnsu9pJZtyGWcb9FzGKMWaNNTzFUJygbfw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTE4/NzM0ODQ4MC9waG90/by9oYXBweS15b3Vu/Zy13b21hbi1sb29r/aW5nLW91dC1vZi1j/YXItd2luZG93Lmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1s/VmZoWTI3WlJsdkFN/OFB3SzVQRGN4S3c1/bnFKcUdfTV9MWjZh/TGIyTlJNPQ"
          alt="Car Rental"
        />

        <div className="flex-1">
          <h2 className="text-3xl font-semibold">Why Choose Us</h2>
          <p className="text-sm text-slate-500 mt-2">
            Connect with well-maintained vehicles and enjoy seamless bookings, flexible payment options, and reliable customer support.
          </p>

          <div className="flex flex-col gap-6 mt-6">
            <FeatureCard
              img="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/flashEmoji.png"
              title="Fast & Easy Booking"
              description="Reserve your preferred car in just a few clicks with real-time availability."
            />
            <FeatureCard
              img="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/colorsEmoji.png"
              title="Wide Range of Cars"
              description="Choose from hatchbacks, sedans, SUVs, luxury and electric vehicles for any occasion."
            />
            <FeatureCard
              img="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/aboutSection/puzzelEmoji.png"
              title="Safe & Secure Payment"
              description="Secure offline and online payment options with transparent billing."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

const FeatureCard = ({ img, title, description }) => (
  <div className="flex items-start gap-4">
    <div className="p-3 bg-indigo-50 border border-indigo-200 rounded-lg flex-shrink-0">
      <img src={img} alt={title} className="w-8 h-8" />
    </div>
    <div>
      <h3 className="text-base font-medium text-slate-600">{title}</h3>
      <p className="text-sm text-slate-500">{description}</p>
    </div>
  </div>
);

export default About;
