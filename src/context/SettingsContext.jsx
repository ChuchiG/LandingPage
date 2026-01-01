import React, { createContext, useContext } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { defaultShortcuts } from '../data/defaultShortcuts';

const SettingsContext = createContext();

export const useSettings = () => useContext(SettingsContext);

export const SettingsProvider = ({ children }) => {
    const [userName, setUserName] = useLocalStorage('userName', 'Chuchi');
    const [backgroundImage, setBackgroundImage] = useLocalStorage('backgroundImage', 'https://wallpapers.com/images/hd/cristiano-ronaldo-portugal-best-in-world-plnysna243olxc5x.jpg');
    const [shortcuts, setShortcuts] = useLocalStorage('shortcuts', defaultShortcuts);
    const [schedule, setSchedule] = useLocalStorage('schedule', { morning: 5, afternoon: 12, night: 20 });

    const value = {
        userName,
        setUserName,
        backgroundImage,
        setBackgroundImage,
        shortcuts,
        setShortcuts,
        schedule,
        setSchedule
    };

    return (
        <SettingsContext.Provider value={value}>
            {children}
        </SettingsContext.Provider>
    );
};
