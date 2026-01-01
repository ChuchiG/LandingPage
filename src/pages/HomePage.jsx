import React, { useState, useEffect } from 'react';
import { useTimeOfDay } from '../hooks/useTimeOfDay';
import { useSettings } from '../context/SettingsContext';
import SearchBar from '../components/SearchBar';
import ShortcutGrid from '../components/ShortcutGrid';
import SettingsModal from '../components/SettingsModal';

const HomePage = () => {
    const { timeOfDay, greetingPrefix } = useTimeOfDay();
    const { shortcuts, userName } = useSettings();
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        // Trigger animation on mount
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const currentShortcuts = shortcuts[timeOfDay] || [];

    const timeTranslation = {
        morning: 'mañana',
        afternoon: 'tarde',
        night: 'noche'
    };

    return (
        <div className={`
      relative min-h-screen flex flex-col items-center justify-center p-6
      transition-all duration-[2000ms] ease-out
      ${visible ? 'backdrop-blur-xl bg-black/30' : 'backdrop-blur-none bg-transparent'}
    `}>

            {/* Container for content with staggered animation */}
            <div className={`
         flex flex-col items-center w-full max-w-4xl
         transition-all duration-[2000ms] ease-out delay-500 transform
         ${visible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}
      `}>
                <h1 className="text-6xl md:text-8xl font-bold text-white mb-16 tracking-tighter drop-shadow-2xl text-center">
                    {greetingPrefix} {userName}
                </h1>

                {/* Text removed as per user request */}

                <SearchBar />
                <ShortcutGrid shortcuts={currentShortcuts} />
            </div>

            <div className={`fixed bottom-0 right-0 p-6 transition-opacity duration-1000 delay-1000 ${visible ? 'opacity-100' : 'opacity-0'}`}>
                <SettingsModal />
            </div>
        </div>
    );
};

export default HomePage;
