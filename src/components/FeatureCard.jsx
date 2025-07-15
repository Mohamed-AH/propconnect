import React from 'react';

const FeatureCard = ({ icon: Icon, title, description, gradient = false }) => {
  return (
    <div className={`p-8 rounded-2xl transition-all duration-300 hover:scale-105 ${
      gradient ? 'bg-gradient-to-br from-saudi-green to-vision-blue text-white' : 'bg-white shadow-lg hover:shadow-xl'
    }`}>
      <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${
        gradient ? 'bg-white/20' : 'bg-gradient-to-br from-saudi-green to-vision-blue'
      }`}>
        <Icon className={`w-7 h-7 ${gradient ? 'text-white' : 'text-white'}`} />
      </div>
      <h3 className={`text-xl font-bold mb-3 ${gradient ? 'text-white' : 'text-gray-800'}`}>
        {title}
      </h3>
      <p className={`text-sm leading-relaxed ${gradient ? 'text-white/90' : 'text-gray-600'}`}>
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;