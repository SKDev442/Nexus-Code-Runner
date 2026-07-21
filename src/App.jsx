import { useState } from 'react'
import { BrowserRouter , Route, Routes } from 'react-router-dom';
import Home from './home';
import Navbar from './navbar';
import Selection from './selection';
import EditorUI from './editorInterface';
import sampleCodes from './sampleCode';
import Setting from './setting';
import About from './about';
import './App.css'


function App() {
  
  let [code, setCode]= useState(()=>{
    
   if(localStorage.getItem('code')){

    return localStorage.getItem('code');
   }

   else{
    return sampleCodes.Java;
   }
   });


  let [lang, setLang]= useState(()=>{
    
   if(localStorage.getItem('lang')){

    return localStorage.getItem('lang');
   }

   else{
    return 'Java';
   }
  });
  let [fontSize, setFontSize]= useState('20');
  
   
  const [settings, setSettings] = useState(()=>{

   if(localStorage.getItem('settings')){
    return JSON.parse(localStorage.getItem('settings'));
   }

   else{
    let obj= {
     theme: 'dark',
     fontSize: '1.2rem',
     fontFamily: '"Fira Code", monospace',
     inputChar:','
  }
   return obj;
   }
  });

 
  return ( 
   <div className='app'>

 
    <BrowserRouter>
    <Navbar/>
      
      <Routes>
 
        <Route path='/' element={<Home/>}/>
        <Route path='/categories' element={<Selection setCode={setCode} setLang={setLang} settings={settings}/>}/>
        <Route path='/editor' element={<EditorUI settings={settings} fontSize={fontSize} code={code} setCode={setCode} lang={lang}/>}/>
        <Route path='/setting' element={<Setting setSettings={setSettings} settings={settings}/>}/>
        <Route path='/about' element={<About/>}/>

      </Routes>
    </BrowserRouter>

   </div>
  )
}

export default App