import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import sampleCodes from './sampleCode';


const languages = [
  { name: 'C', icon: 'c-plain' },
  { name: 'C++', icon: 'cplusplus-plain' },
  { name: 'Java', icon: 'java-plain' },
  { name: 'Python', icon: 'python-plain' },
  { name: 'JavaScript', icon: 'javascript-plain' },
];

const Selection = (prop) => {
  const navigate = useNavigate();

  let isDark = prop.settings.theme === 'dark';

  return (
    <div style={{background:isDark ? '#0a0714' : '#f8f8f8',
      color:isDark ? '#ffffff' : '#201e1e'
    }} className="min-h-screen bg-[#0a0714] text-white p-10">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-2">Select Environment</h1>
        <p className="text-gray-400 mb-10">Choose a language to initialize your workspace.</p>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {languages.map((lang) => (
            
            <div style={{background: isDark ? '#161226':'#d5d5d5', color:isDark ? '#ffffff' : '#141313'}} 
              key={lang.name}
              className="group relative bg-[#161226] border border-gray-800 rounded-xl p-6 flex flex-col items-center hover:border-indigo-500 transition-all duration-300"
            >
              {/* Language Logo from Devicon CDN */}
              <div className="w-20 h-30 mb-6 flex items-center justify-center">
                <img 
                  src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${lang.icon.split('-')[0]}/${lang.icon.split('-')[0]}-original.svg`} 
                  alt={lang.name}
                  className="w-full h-full object-contain filter brightness-110"
                />
              </div>
              
              <h3 className="text-lg font-semibold mb-6">{lang.name}</h3>
              

              <Link className='w-full p-2 cursor-pointer ' to='/editor'>

              <button 
                onClick={() =>{                          
                    let name= lang.name;
                    localStorage.setItem('lang',lang.name);
                    prop.setLang(lang.name);
                    prop.setCode(sampleCodes[lang.name]); 
                    localStorage.setItem('code',sampleCodes[lang.name]);
                    
                }}
                className="w-full py-2 bg-white/5 hover:bg-indigo-600 border border-gray-700 cursor-pointer rounded-md transition-colors font-medium text-sm"
              >
                START
              </button>

              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Selection;