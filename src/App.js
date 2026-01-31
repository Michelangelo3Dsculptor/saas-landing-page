import React from 'react';
import { motion } from 'framer-motion';

// Replace with actual icons
const Icon = () => (
  <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
  </svg>
);

const App = () => {
  const brandColors = {
    primary: '#3B82F6', // Blue-500
    dark: '#111827',   // Gray-900
    light: '#F9FAFB',  // Gray-50
    textDark: '#1F2937',// Gray-800
    textLight: '#E5E7EB', // Gray-200
  };

  return (
    <div className="bg-gray-900 text-gray-200 font-sans">
      
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="min-h-screen flex flex-col justify-center items-center text-center px-4"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">The Future of Development is Here</h1>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-8">
          Our developer tool revolutionizes your workflow, saving you time and boosting productivity.
        </p>
        <div className="w-full max-w-3xl h-64 bg-black rounded-lg shadow-2xl flex justify-center items-center border border-gray-700">
          <motion.div 
            className="text-gray-500"
            initial={{ opacity: 0.5 }}
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
          >
            [ Animated Demo Here ]
          </motion.div>
        </div>
      </motion.section>

      {/* Features Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Why You'll Love It</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[...Array(6)].map((_, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="bg-gray-800 p-6 rounded-lg"
              >
                <Icon />
                <h3 className="text-xl font-semibold mt-4 mb-2">Feature {i + 1}</h3>
                <p className="text-gray-400">A brief, compelling description of this amazing feature.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Code Comparison */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold mb-12">Transform Your Code</h2>
          <div className="flex flex-col md:flex-row gap-8">
            <div className="flex-1 bg-gray-800 p-4 rounded-lg">
              <h3 className="text-lg font-semibold mb-2">Before</h3>
              <pre className="text-left text-sm bg-gray-900 p-4 rounded-md overflow-x-auto"><code>
                {`// A lot of verbose, complicated code...\nconsole.log("This is hard to read");`}
              </code></pre>
            </div>
            <div className="flex-1 bg-gray-800 p-4 rounded-lg border-2 border-blue-500">
              <h3 className="text-lg font-semibold mb-2">After</h3>
              <pre className="text-left text-sm bg-gray-900 p-4 rounded-md overflow-x-auto"><code>
                {`// Clean, simple, and powerful...\nmagicTool.doEverything();`}
              </code></pre>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12">Choose Your Plan</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Free', 'Pro', 'Enterprise'].map((tier, i) => (
              <motion.div 
                key={tier}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`bg-gray-800 p-8 rounded-lg text-center ${tier === 'Pro' ? 'border-2 border-blue-500' : ''}`}
              >
                <h3 className="text-2xl font-bold mb-4">{tier}</h3>
                <p className="text-4xl font-extrabold mb-6">${tier === 'Free' ? '0' : tier === 'Pro' ? '49' : 'Custom'}</p>
                <ul className="text-gray-400 mb-8">
                  <li className="mb-2">Feature A</li>
                  <li className="mb-2">Feature B</li>
                  <li className="mb-2">Feature C</li>
                </ul>
                <button className={`w-full py-3 rounded-lg font-semibold ${tier === 'Pro' ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-700 hover:bg-gray-600'}`}>
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Carousel */}
      <section className="py-20 px-4 bg-gray-800">
        <div className="container mx-auto text-center">
            <h2 className="text-4xl font-bold mb-12">Loved by Developers</h2>
             <div className="p-8 bg-gray-900 rounded-lg max-w-2xl mx-auto">
                <p className="text-lg italic text-gray-400 mb-4">"This tool has completely changed the way I work. I can't imagine going back."</p>
                <p className="font-semibold">- A Happy Developer</p>
             </div>
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-20 px-4">
        <h2 className="text-4xl font-bold mb-4">Ready to Start?</h2>
        <p className="text-lg text-gray-400 mb-8">Sign up now and get a 14-day free trial of our Pro plan.</p>
        <div className="flex justify-center">
          <input type="email" placeholder="Enter your email" className="bg-gray-800 border border-gray-700 rounded-l-lg px-4 py-3 w-full max-w-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-r-lg px-6 py-3">
            Sign Up
          </button>
        </div>
      </section>
      
    </div>
  );
};

export default App;
