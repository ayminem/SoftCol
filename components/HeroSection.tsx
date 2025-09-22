import React, { useState, useEffect } from 'react';

const AnimatedText: React.FC<{ text: string }> = ({ text }) => {
  return (
    <h1 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
      {text.split("").map((char, index) => (
        <span
          key={index}
          className="inline-block transition-all duration-500 ease-out"
          style={{
            animation: `fadeInUp 0.5s ${index * 0.05}s both`,
          }}
        >
          {char === " " ? "\u00A0" : char}
        </span>
      ))}
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </h1>
  );
};

const TypingEffect: React.FC<{ texts: string[]; speed?: number }> = ({ texts, speed = 100 }) => {
  const [displayedText, setDisplayedText] = useState('');
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    let currentIndex = 0;
    const currentText = texts[textIndex];

    const intervalId = setInterval(() => {
      if (currentIndex <= currentText.length) {
        setDisplayedText(currentText.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(intervalId);
        setTimeout(() => {
          setTextIndex((prevIndex) => (prevIndex + 1) % texts.length);
        }, 2000);
      }
    }, speed);

    return () => clearInterval(intervalId);
  }, [textIndex, texts, speed]);

  return <p className="mt-4 text-lg md:text-xl text-gray-300">{displayedText}<span className="animate-ping">|</span></p>;
};


const HeroSection: React.FC = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-center pt-20">
      <div className="container mx-auto px-6">
        <AnimatedText text="Unlock Your Digital Domain" />
        <TypingEffect texts={[
          "Acquire premium .com domains.",
          "Build your brand identity.",
          "Secure your online future."
        ]} />
        <div className="mt-8 flex justify-center space-x-4">
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3 px-8 rounded-lg text-lg transform hover:scale-105 transition-transform duration-300 shadow-lg shadow-cyan-500/30">
            Browse Domains
          </button>
          <button className="bg-gray-700/50 border border-gray-600 text-white font-semibold py-3 px-8 rounded-lg text-lg transform hover:scale-105 hover:bg-gray-700 transition-all duration-300">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
