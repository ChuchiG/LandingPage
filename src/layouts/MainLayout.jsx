import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useSettings } from '../context/SettingsContext';

const MainLayout = () => {
    const { backgroundImage } = useSettings();

    return (
        <div className="min-h-screen w-full relative overflow-hidden bg-gray-900">
            {/* Background Image Layer */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000"
                style={{ backgroundImage: `url(${backgroundImage})` }}
            >
                <div className="absolute inset-0 bg-black/40" /> {/* Overlay */}
            </div>

            {/* Top Menu */}
            <nav className="absolute top-0 left-0 w-full z-50 p-6 flex justify-center">
                <div className="flex gap-8 bg-black/30 backdrop-blur-md px-8 py-3 rounded-full border border-white/10 shadow-2xl">
                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            `text-sm font-medium tracking-wide transition-all duration-300 ${isActive ? 'text-white scale-105' : 'text-gray-400 hover:text-white'}`
                        }
                    >
                        INICIO
                    </NavLink>
                    <NavLink
                        to="/background"
                        className={({ isActive }) =>
                            `text-sm font-medium tracking-wide transition-all duration-300 ${isActive ? 'text-white scale-105' : 'text-gray-400 hover:text-white'}`
                        }
                    >
                        FONDO
                    </NavLink>
                </div>
            </nav>

            {/* Content */}
            <div className="relative z-10">
                <Outlet />
            </div>
        </div>
    );
};

export default MainLayout;
