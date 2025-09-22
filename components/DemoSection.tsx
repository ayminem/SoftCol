import React, { useEffect, useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const chartData = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 700 },
  { name: 'Jul', value: 900 },
];

const codeSnippet = `
// Initialize your project with a premium domain
const domain = "your-idea.com";

function launch(projectName) {
  if (projectName.hasPremiumDomain) {
    console.log(\`🚀 Launching \${projectName} on \${domain}!\`);
    return { success: true, globalReach: true };
  }
}

launch("MyAwesomeApp");
`;

const AnimatedCodeSnippet: React.FC = () => {
    const [displayedCode, setDisplayedCode] = useState('');
    const [ref, isVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.5 });

    useEffect(() => {
        // FIX: Use ReturnType<typeof setInterval> for browser compatibility instead of NodeJS.Timeout.
        let typingTimeout: ReturnType<typeof setInterval>;
        if (isVisible) {
            let i = 0;
            typingTimeout = setInterval(() => {
                if (i < codeSnippet.length) {
                    setDisplayedCode(prev => prev + codeSnippet.charAt(i));
                    i++;
                } else {
                    clearInterval(typingTimeout);
                }
            }, 10);
        }
        // FIX: Use clearInterval to clean up the interval from setInterval.
        return () => clearInterval(typingTimeout);
    }, [isVisible]);

    return (
        <div ref={ref} className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-left h-80 overflow-auto">
            <pre><code className="text-cyan-300">{displayedCode}</code></pre>
        </div>
    );
};

const DemoSection: React.FC = () => {
  const [ref, isVisible] = useScrollAnimation<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section id="demo" className="py-20 bg-gray-900/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-white">Visualize The Potential</h2>
          <p className="text-gray-400 mt-2">Our domains are more than names—they're growth engines.</p>
        </div>
        <div ref={ref} className={`transition-opacity duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="bg-gray-800/50 p-6 rounded-2xl border border-gray-700 h-96">
              <h3 className="text-xl font-bold mb-4 text-white">Domain Value Appreciation</h3>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#4A5568" />
                  <XAxis dataKey="name" stroke="#A0AEC0" />
                  <YAxis stroke="#A0AEC0" />
                  <Tooltip contentStyle={{ backgroundColor: '#1A202C', border: '1px solid #4A5568' }} />
                  <Legend />
                  <Line type="monotone" dataKey="value" stroke="#38BDF8" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 8 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
            <div>
              <AnimatedCodeSnippet />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;