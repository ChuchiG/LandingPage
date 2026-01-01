import { useState, useEffect } from 'react';
import { useSettings } from '../context/SettingsContext';

export const useTimeOfDay = () => {
    const { schedule } = useSettings();
    const [timeOfDay, setTimeOfDay] = useState('morning');
    const [greetingPrefix, setGreetingPrefix] = useState('Buenos días');

    useEffect(() => {
        const updateTime = () => {
            const hour = new Date().getHours();

            // Handle edge case where night wraps around (e.g. night starts at 22, so 23, 0, 1... are night)
            // Simplified logic assuming sequential hours for now based on user request structure
            // 5-12 (Morning), 12-20 (Afternoon), 20-5 (Night)

            const { morning, afternoon, night } = schedule;

            if (hour >= morning && hour < afternoon) {
                setTimeOfDay('morning');
                setGreetingPrefix('Buenos días');
            } else if (hour >= afternoon && hour < night) {
                setTimeOfDay('afternoon');
                setGreetingPrefix('Buenas tardes');
            } else {
                setTimeOfDay('night');
                setGreetingPrefix('Buenas noches');
            }
        };

        updateTime();
        const interval = setInterval(updateTime, 60000); // Check every minute
        return () => clearInterval(interval);
    }, [schedule]);

    return { timeOfDay, greetingPrefix };
};
