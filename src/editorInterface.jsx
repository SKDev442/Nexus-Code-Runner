import React, { useState } from 'react';
// 1. First, import the Prism core
import EditorM from "@monaco-editor/react";

//here is api function
import runCode from './api';

const Editor = ({code , setCode , lang , fontSize, settings}) => {

 let [output,setOutput]= useState('Output will be displayed here...');
 let [input, setInput]= useState('Input here');
   
  const isDark = settings.theme === 'dark';

 
 const getId= (lang)=>{

  switch(lang){
     case 'Python': return 71;
      case 'Java': return 62;
      case 'C++': return 54;
      case 'C': return 48;
      default: return 63;
  }
 }

 const getLanguage = (lang) => {
    switch (lang) {
      case 'Python': return 'python';
      case 'Java': return 'java';
      case 'C++': return 'cpp';
      case 'C': return 'c';
      default: return 'javascript';
    }
  };

  
  function formatInput(input){
    
    console.log('input char', settings.inputChar)

    let fInput= input.replaceAll(settings.inputChar,'\n');

    return fInput;
  }

 
  function run(){
  //  setOutput("Running....");
   let o;

   let fInput = formatInput(input);

   let id= getId(lang)
   
   o= runCode(code, id ,fInput);
    
   setOutput(o);
  }



  return (
    <div style={{background:isDark ? '#0a0714': '#ffff'}}  className="min-h-screen bg-[#0a0714] text-white p-6 flex flex-col gap-6">
      
      {/* Main Split Container */}
      <div className="flex flex-col lg:flex-row gap-6 ">
        
        {/* Code Input (Bigger Container) */}
        <div className="flex-[2] bg-[#161226] border-2 border-gray-800 rounded-xl  flex flex-col h-120 select-text overflow-auto">
          <div style={{ backgroundColor: isDark ?'transparent' : '#fff'}} className=" p-3 flex justify-between items-center ">
            <h2 className=" text-sm font-bold uppercase tracking-widest text-gray-400">Source</h2>
            <button onClick={run} className="px-4 py-1.5 bg-indigo-600 hover:bg-indigo-500 rounded text-xs font-bold transition-all cursor-pointer">RUN CODE</button>
          </div>
          <hr style={{backgroundColor: isDark ? '#000' : '#fff' }} className=' m-0 '/>
       <EditorM
         height="100%"
        language={getLanguage(lang)} // e.g., 'cpp'
         value={code}
        onChange={(newCode) => setCode(newCode || "")}
        theme={isDark ? "vs-dark" : "light"}
       options={{
       fontFamily: settings.fontFamily,
       fontSize: parseInt(settings.fontSize),
       padding: { top: 20 },
       automaticLayout: true,
       scrollBeyondLastLine: false,
       scrollbar: {
        vertical: 'auto',
    }   } }    />
        </div>

       <div className='flex flex-col flex-1 gap-4'>
       {/*Input container*/}

       <div style={{background: isDark ? "#161226" : "white"}} className="flex flex-col bg-[#161226] border-2 border-gray-800 rounded-xl mb-4 p-3">
  <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-2">Input</h2>
  <textarea
   style={{background: isDark ? "#1e1e2e" : "white"}}
    onChange={(e) => setInput(e.target.value)}
    placeholder="Enter your program input here..."
    className="w-full h-24 bg-[#1e1e2e] text-white p-2 rounded border border-gray-700 focus:outline-none focus:border-indigo-500 resize-none font-mono text-sm"
  />
</div>


        {/* Output Area (Smaller Container) */}
        
        <div style={{background:isDark ? '#282525': '#ece6e6'}} className="flex-1 flex flex-col bg-[#161226] border-2 border-gray-800 rounded-xl p-3">
          <h2 className="text-sm font-bold uppercase tracking-widest text-gray-400 mb-4">Output</h2>
          <div style={{ 
    width: '100%', 
    overflowX: 'auto', 
    whiteSpace: 'pre-wrap',
    background:isDark ? '#282525': '#ece6e6',
    color:isDark ? '#4afb59' : '#302f2f',
    wordBreak: 'break-all', 
    height:'100%'


}} className="flex-1 bg-[#0a0714] rounded p-4 font-mono text-sm text-green-400 ">
            <p>{output} </p>
          </div>
 </div>

        </div>
      </div>

      {/* Info Section */}
      <footer  className={`bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-6 ${isDark ? 'text-white' : 'text-gray-600'}`}>
        <h3 className="text-lg font-bold mb-2">Nexus Engine V1.0</h3>
        <p className="text-sm  max-w-2xl">
          Powered by the SK Productions core. This environment is optimized for low-latency execution. 
          Ensure your syntax is correct before running. System status: <span className="text-green-500 font-bold">ONLINE</span>
        </p>
      </footer>
    </div>
  );
};

export default Editor;