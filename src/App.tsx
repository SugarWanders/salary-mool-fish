import { useState } from 'react';
import { MainDisplay } from './components/MainDisplay';
import { SettingsPanel } from './components/SettingsPanel';
import { BossMode } from './components/BossMode';
import { Navigation } from './components/Navigation';
import { useBossMode } from './hooks/useBossMode';
import './App.css';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  const { isBossMode } = useBossMode();

  return (
    <div className="App">
      {isBossMode ? (
        <BossMode isActive={isBossMode} />
      ) : (
        <>
          <MainDisplay />
          <Navigation 
            onOpenSettings={() => setSettingsOpen(true)}
          />
        </>
      )}
      
      <SettingsPanel 
        isOpen={settingsOpen} 
        onClose={() => setSettingsOpen(false)} 
      />
    </div>
  );
}

export default App;
