import { useEffect } from "react";

const SettingsPage = ({ settings, setSettings }) => {
  const isDark = settings.theme === 'dark';

  const styles = {
    container: {
      position: 'fixed',
     
      width: '100vw',
      height: '100vh',
      backgroundColor: isDark ? '#0b0439' : '#f9f9f9',
      color: isDark ? '#ffffff' : '#1a1a1a',
      display: 'flex',
      flexDirection: 'column',
      boxSizing: 'border-box',
      zIndex: 9999
    },
    row: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px',
      borderBottom: `2px solid ${isDark ? '#333' : '#ddd'}`
    },
    label: { fontSize: '1.5rem', fontWeight: '600' },
    select: {
      padding: '15px 40px',
      fontSize: '1.2rem',
      borderRadius: '8px',
      backgroundColor: isDark ? '#252526' : '#fff',
      color: isDark ? '#fff' : '#000',
      border: `1px solid ${isDark ? '#555' : '#ccc'}`,
      cursor: 'pointer'
    }
  };

  useEffect(function(){
    //console.log(settings)
   localStorage.setItem('settings',JSON.stringify(settings));
  },[settings])

  return (
    <div style={styles.container}>
      <h1 className="p-5" style={{ fontSize: '2rem'}}>Settings</h1>

      {/* Theme */}
      <div style={styles.row}>
        <div style={styles.label}>Theme Mode</div>
        <select style={styles.select} value={settings.theme} onChange={(e) => setSettings({...settings, theme: e.target.value})}>
          <option value="light">Light Mode</option>
          <option value="dark">Dark Mode</option>
        </select>
      </div>

      {/* Font Size */}
      <div style={styles.row}>
        <div style={styles.label}>Editor's Font Size</div>
        <select style={styles.select} value={settings.fontSize} onChange={(e) => setSettings({...settings, fontSize: parseInt(e.target.value)})}>
          <option value="10">Small</option>
          <option value="15">Medium</option>
          <option value="20">Large</option>
          <option value="25">Very Large</option>
        </select>
      </div>

      {/* Font Style */}
      <div style={styles.row}>
        <div style={styles.label}>Editor's Font Style</div>
        <select style={styles.select} value={settings.fontFamily} onChange={(e) => setSettings({...settings, fontFamily: e.target.value})}>
          <option value="'Fira Code', monospace">Fira Code</option>
          <option value="'Courier New', monospace">Courier New</option>
          <option value="'Roboto Mono', monospace">Roboto Mono</option>
          <option value="'Consolas', monospace">Consolas</option>
        </select>
      </div>


      <div style={styles.row}>
        <div style={styles.label}>Input Separator</div>
        <select style={styles.select} value={settings.inputChar} onChange={(e) => setSettings({...settings, inputChar: e.target.value})}>
          <option value=",">,</option>
          <option value="&">&</option>
          <option value="|">|</option>
          <option value="#">#</option>
        </select>
      </div>
    </div>
  );
};

export default SettingsPage;