import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0714] text-white p-6 font-sans">
      {/* Hero Section */}
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <h2 className="text-sm font-bold text-indigo-400 tracking-[0.2em] uppercase mb-4">
          Elite Coding Environment
        </h2>
        <h1 className="text-7xl font-extrabold tracking-tighter bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent mb-6">
          NEXUS EDITOR
        </h1>
        <p className="max-w-xl text-gray-400 text-lg mb-10 leading-relaxed">
          A high-velocity development utility. Experience low-latency execution and seamless interface fluidity for your most demanding projects.
        </p>

        <div className="flex gap-4">
          <button 
            onClick={() => navigate('/categories')}
            className="px-8 py-3 bg-indigo-600 hover:bg-indigo-500 rounded-md font-semibold transition-all shadow-[0_0_20px_rgba(79,70,229,0.3)]"
          >
            Show Categories
          </button>
          <button className="px-8 py-3 bg-gray-800 hover:bg-gray-700 rounded-md font-semibold transition-all">
            DOCUMENTATION
          </button>
        </div>
      </div>

      {/* Features Grid */}
      <section className="max-w-5xl mx-auto py-16">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">Features</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: "Instant Execution", desc: "Our engine processes your code in milliseconds, providing real-time feedback with zero overhead." },
            { title: "Binary Safe", desc: "Full support for complex character encoding, ensuring your code output is never garbled or corrupted." },
            { title: "Modern Workflow", desc: "Designed for high-speed interaction, our UI clears the path so you can focus on logic." }
          ].map((item, i) => (
            <div key={i} className="p-6 bg-[#161226] border border-gray-800 rounded-lg hover:border-indigo-500 transition-colors">
              <h4 className="text-lg font-bold mb-3">{item.title}</h4>
              <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture Section */}
      <section className="max-w-5xl mx-auto py-10">
        <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-8">Architectural Philosophy</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div style={{background:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRDO73yQV3AxEL-6S22sx3UG_Cpa7oolOBijFYGnq-35g&s=10)'}} className="h-52  rounded-lg  flex flex-col justify-end">
          <div className='bg-white/10 backdrop-blur-md border border-white/20  p-2 shadow-lg'>
            <h4 className="text-xl font-bold">Systems Engineering</h4>
            <p className="text-sm text-indigo-200">Optimized data pathways for raw speed.</p>
            </div>
          </div>
          <div style={{background:'url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRNdhpMxcFtF-0jFDInST3-HQmzbZMLB3eoa04LwkrBt2YeJazFEohgics&s=10)' , backgroundRepeat:'no-repeat', backgroundSize:'100%'}} className="h-52 bg-gradient-to-br from-purple-900 to-pink-900 rounded-lg  flex flex-col justify-end">

           <div className='bg-white/10 backdrop-blur-md border border-white/20  p-2 shadow-lg'>
            <h4 className="text-xl font-bold">Fluid UI Deployment</h4>
            <p className="text-sm text-pink-200">Interface agility for continuous flow state.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;