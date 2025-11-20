import React from 'react';

const FeatureCard = ({ icon: Icon, title, description, gradient = false, colorScheme = 'teal' }) => {
  // Define color schemes inspired by Saudi heritage
  const colorSchemes = {
    teal: {
      gradient: 'from-saudi-teal to-heritage-turquoise',
      iconBg: 'bg-saudi-teal/10',
      iconColor: 'text-saudi-teal',
      borderHover: 'hover:border-saudi-teal/30'
    },
    gold: {
      gradient: 'from-desert-amber to-saudi-gold',
      iconBg: 'bg-saudi-gold/10',
      iconColor: 'text-saudi-gold',
      borderHover: 'hover:border-saudi-gold/30'
    },
    burgundy: {
      gradient: 'from-saudi-burgundy to-heritage-coral',
      iconBg: 'bg-saudi-burgundy/10',
      iconColor: 'text-saudi-burgundy',
      borderHover: 'hover:border-saudi-burgundy/30'
    }
  };

  const scheme = colorSchemes[colorScheme] || colorSchemes.teal;

  return (
    <div
      className={`
        luxury-card p-10 group
        ${gradient
          ? `bg-gradient-to-br ${scheme.gradient} text-white border-none`
          : `${scheme.borderHover}`
        }
      `}
    >
      <div
        className={`
          w-20 h-20 rounded-2xl flex items-center justify-center mb-6
          transition-all duration-300 group-hover:animate-float
          ${gradient
            ? 'bg-white/20 backdrop-blur-sm'
            : `bg-gradient-to-br ${scheme.gradient}`
          }
        `}
      >
        <Icon className={`w-10 h-10 ${gradient ? 'text-white' : 'text-white'}`} />
      </div>

      <h3 className={`
        font-display text-2xl font-bold mb-4
        ${gradient ? 'text-white' : 'text-night-sky'}
      `}>
        {title}
      </h3>

      <p className={`
        leading-relaxed text-base
        ${gradient ? 'text-white/90' : 'text-night-sky/70'}
      `}>
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;