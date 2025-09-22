import React from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { BriefcaseIcon, GlobeIcon, RocketIcon, ZapIcon } from './icons/FeatureIcons';

const features = [
  {
    icon: <BriefcaseIcon />,
    title: 'Short & Memorable',
    description: 'Our domains are easy to remember, type, and share, giving you an instant competitive edge.',
  },
  {
    icon: <ZapIcon />,
    title: 'Tech-Ready',
    description: 'Perfect for startups, apps, and tech companies looking for a modern and professional online identity.',
  },
  {
    icon: <GlobeIcon />,
    title: 'Global Reach',
    description: 'A premium .com domain provides credibility and global recognition for your brand.',
  },
  {
    icon: <RocketIcon />,
    title: 'Investment Potential',
    description: 'Acquire a valuable digital asset that can appreciate over time. Secure your future today.',
  },
];

const FeatureCard: React.FC<{ feature: typeof features[0], index: number }> = ({ feature, index }) => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.1 });
  
  const animationClass = isVisible
    ? 'opacity-100 transform translate-y-0'
    : 'opacity-0 transform translate-y-10';
  
  const delay = `${index * 100}ms`;

  return (
    <div
      ref={ref}
      className={`bg-gray-800/50 p-8 rounded-2xl border border-gray-700 group transition-all duration-700 ease-out ${animationClass}`}
      style={{ transitionDelay: delay }}
    >
      <div className="flex-shrink-0 mb-4 inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-lg text-white group-hover:animate-pulse">
        {feature.icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
      <p className="text-gray-400">{feature.description}</p>
    </div>
  );
};


const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Why Choose Softcol.com?</h2>
          <p className="text-gray-400 mt-2">The ultimate destination for premium digital assets.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
