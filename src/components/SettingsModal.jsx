import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Settings, X, Save, CircleHelp, Link, ChevronDown, ChevronRight, ChevronLeft } from 'lucide-react';
import * as Icons from 'lucide-react';
import { useSettings } from '../context/SettingsContext';

const AVAILABLE_ICONS = [
    'Newspaper', 'Mail', 'Calendar', 'Github', 'Linkedin', 'Code',
    'Youtube', 'Tv', 'Twitch', 'Music', 'Globe', 'Search',
    'Book', 'ShoppingCart', 'Briefcase', 'Camera', 'Image', 'Map',
    'Play', 'Terminal', 'Twitter', 'Instagram', 'Facebook'
];

const SettingsModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { backgroundImage, setBackgroundImage, userName, setUserName, schedule, setSchedule, shortcuts, setShortcuts } = useSettings();
    const [bgInput, setBgInput] = useState(backgroundImage);
    const [userInput, setUserInput] = useState(userName);
    const [scheduleType, setScheduleType] = useState('default'); // default, option2, custom
    const [customSchedule, setCustomSchedule] = useState(schedule);
    const [showHelp, setShowHelp] = useState(false);

    // Config state for shortcuts
    const [localShortcuts, setLocalShortcuts] = useState(shortcuts);

    // Accordion state
    const [expandedSection, setExpandedSection] = useState(null); // 'morning', 'afternoon', 'night', or null
    const [editingShortcut, setEditingShortcut] = useState(null); // { section: 'morning', index: 0 } or null

    const handleSave = () => {
        setBackgroundImage(bgInput);
        setUserName(userInput);
        setShortcuts(localShortcuts);

        if (scheduleType === 'default') {
            setSchedule({ morning: 5, afternoon: 12, night: 20 });
        } else if (scheduleType === 'option2') {
            setSchedule({ morning: 8, afternoon: 15, night: 22 });
        } else {
            setSchedule(customSchedule);
        }

        setIsOpen(false);
    };

    const handleShortcutChange = (section, index, field, value) => {
        setLocalShortcuts(prev => ({
            ...prev,
            [section]: prev[section].map((sc, i) => i === index ? { ...sc, [field]: value } : sc)
        }));
    };

    const toggleSection = (section) => {
        if (expandedSection === section) {
            setExpandedSection(null);
        } else {
            setExpandedSection(section);
        }
        setEditingShortcut(null); // Close editor when switching sections
    };

    const ShortcutSection = ({ title, timeKey }) => {
        const isExpanded = expandedSection === timeKey;

        return (
            <div className="mb-4 bg-white/5 rounded-xl overflow-hidden border border-white/5 transition-all duration-300">
                <button
                    onClick={() => toggleSection(timeKey)}
                    className="w-full p-4 flex items-center justify-between hover:bg-white/5 transition-colors"
                >
                    <h3 className="text-white font-medium flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${timeKey === 'morning' ? 'bg-yellow-400' : timeKey === 'afternoon' ? 'bg-orange-500' : 'bg-indigo-500'}`}></span>
                        {title}
                    </h3>
                    {isExpanded ? <ChevronDown className="h-5 w-5 text-gray-400" /> : <ChevronRight className="h-5 w-5 text-gray-400" />}
                </button>

                {isExpanded && (
                    <div className="p-4 pt-0 border-t border-white/5 animate-in slide-in-from-top-2 duration-200">
                        {!editingShortcut ? (
                            <div className="grid grid-cols-1 gap-3 mt-4">
                                {localShortcuts[timeKey]?.map((shortcut, index) => {
                                    const IconExp = Icons[shortcut.icon] || Icons.Link;
                                    return (
                                        <button
                                            key={shortcut.id}
                                            onClick={() => setEditingShortcut({ section: timeKey, index })}
                                            className="p-3 bg-white/5 hover:bg-white/10 rounded-lg flex items-center gap-3 transition-colors group text-left"
                                        >
                                            <div className="p-2 bg-white/10 rounded-md">
                                                <IconExp className="h-5 w-5 text-white/70 group-hover:text-white" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-white text-sm font-medium">{shortcut.name}</p>
                                                <p className="text-gray-500 text-xs truncate max-w-[200px]">{shortcut.url}</p>
                                            </div>
                                            <ChevronRight className="h-4 w-4 text-gray-600 group-hover:text-gray-400" />
                                        </button>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="mt-4">
                                <button
                                    onClick={() => setEditingShortcut(null)}
                                    className="flex items-center text-sm text-gray-400 hover:text-white mb-4 transition-colors"
                                >
                                    <ChevronLeft className="h-4 w-4 mr-1" />
                                    Volver
                                </button>

                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">Nombre</label>
                                        <input
                                            type="text"
                                            value={localShortcuts[editingShortcut.section][editingShortcut.index].name}
                                            onChange={(e) => handleShortcutChange(editingShortcut.section, editingShortcut.index, 'name', e.target.value)}
                                            className="w-full p-2 bg-black/20 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 outline-none"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-1">URL</label>
                                        <input
                                            type="text"
                                            value={localShortcuts[editingShortcut.section][editingShortcut.index].url}
                                            onChange={(e) => handleShortcutChange(editingShortcut.section, editingShortcut.index, 'url', e.target.value)}
                                            className="w-full p-2 bg-black/20 border border-white/10 rounded-lg text-white text-sm focus:border-white/30 outline-none font-mono"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-gray-500 mb-2">Icono</label>
                                        <div className="grid grid-cols-6 gap-2 bg-black/20 p-3 rounded-xl border border-white/10 max-h-32 overflow-y-auto">
                                            {AVAILABLE_ICONS.map(iconName => {
                                                const IconComp = Icons[iconName] || Icons.HelpCircle;
                                                const isSelected = localShortcuts[editingShortcut.section][editingShortcut.index].icon === iconName;
                                                return (
                                                    <button
                                                        key={iconName}
                                                        onClick={() => handleShortcutChange(editingShortcut.section, editingShortcut.index, 'icon', iconName)}
                                                        className={`p-2 rounded-lg flex items-center justify-center transition-all ${isSelected ? 'bg-blue-600 text-white' : 'hover:bg-white/10 text-gray-400 hover:text-white'}`}
                                                        title={iconName}
                                                    >
                                                        <IconComp className="h-5 w-5" />
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    return (
        <>
            <button
                onClick={() => {
                    setBgInput(backgroundImage);
                    setUserInput(userName);
                    setLocalShortcuts(shortcuts);
                    setExpandedSection(null);
                    setEditingShortcut(null);
                    setIsOpen(true);
                }}
                className="fixed bottom-6 right-6 p-4 bg-black/40 backdrop-blur-md rounded-full text-white/50 
                   hover:text-white hover:rotate-90 hover:bg-black/60 transition-all duration-300 border border-white/5 z-50"
            >
                <Settings className="h-6 w-6" />
            </button>

            {isOpen && createPortal(
                <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm animate-in fade-in duration-200 p-6">
                    <div className="bg-gray-900 border border-white/10 p-8 rounded-3xl w-full max-w-5xl shadow-2xl relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                        >
                            <X className="h-6 w-6" />
                        </button>

                        <h2 className="text-2xl font-bold text-white mb-8 text-center">Configuración</h2>

                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1px_1fr] gap-8">
                            {/* Left Column: General Settings */}
                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Nombre de usuario</label>
                                    <input
                                        type="text"
                                        value={userInput}
                                        onChange={(e) => setUserInput(e.target.value)}
                                        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30"
                                        placeholder="Tu nombre"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm text-gray-400 mb-2">Enlace de imagen de fondo</label>
                                    <input
                                        type="text"
                                        value={bgInput}
                                        onChange={(e) => setBgInput(e.target.value)}
                                        className="w-full p-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-white/30"
                                        placeholder="https://..."
                                    />
                                </div>

                                <div className="p-4 bg-white/5 rounded-xl border border-white/5">
                                    <p className="text-gray-400 text-sm mb-3">Horario</p>
                                    <div className="space-y-2">
                                        <label className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="schedule"
                                                checked={scheduleType === 'default'}
                                                onChange={() => setScheduleType('default')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-white text-sm">Por defecto (5-12 / 12-20 / 20-5)</span>
                                        </label>
                                        <label className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="schedule"
                                                checked={scheduleType === 'option2'}
                                                onChange={() => setScheduleType('option2')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-white text-sm">Opción 2 (8-15 / 15-22 / 22-8)</span>
                                        </label>
                                        <label className="flex items-center space-x-2 cursor-pointer">
                                            <input
                                                type="radio"
                                                name="schedule"
                                                checked={scheduleType === 'custom'}
                                                onChange={() => setScheduleType('custom')}
                                                className="text-blue-600 focus:ring-blue-500"
                                            />
                                            <span className="text-white text-sm">Personalizado</span>
                                            <div className="relative ml-2">
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        setShowHelp(!showHelp);
                                                    }}
                                                    className="text-gray-400 hover:text-white transition-colors"
                                                >
                                                    <CircleHelp className="h-4 w-4" />
                                                </button>

                                                {showHelp && (
                                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-3 bg-black/90 border border-white/20 rounded-xl text-xs text-gray-300 z-50 shadow-xl">
                                                        Debes introducir un número entre 0 y 23 para cada franja horaria.
                                                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-black/90"></div>
                                                    </div>
                                                )}
                                            </div>
                                        </label>
                                    </div>

                                    {scheduleType === 'custom' && (
                                        <div className="grid grid-cols-3 gap-2 mt-3">
                                            <div>
                                                <label className="text-xs text-gray-500">Mañana</label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="23"
                                                    value={customSchedule.morning}
                                                    onChange={(e) => setCustomSchedule({ ...customSchedule, morning: parseInt(e.target.value) })}
                                                    className="w-full p-2 bg-black/20 rounded border border-white/10 text-white text-center no-spinner"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-500">Tarde</label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="23"
                                                    value={customSchedule.afternoon}
                                                    onChange={(e) => setCustomSchedule({ ...customSchedule, afternoon: parseInt(e.target.value) })}
                                                    className="w-full p-2 bg-black/20 rounded border border-white/10 text-white text-center no-spinner"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs text-gray-500">Noche</label>
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max="23"
                                                    value={customSchedule.night}
                                                    onChange={(e) => setCustomSchedule({ ...customSchedule, night: parseInt(e.target.value) })}
                                                    className="w-full p-2 bg-black/20 rounded border border-white/10 text-white text-center no-spinner"
                                                />
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Divider (Hidden on mobile) */}
                            <div className="hidden lg:block w-px bg-white/10 h-full"></div>

                            {/* Right Column: Shortcuts */}
                            <div>
                                <h3 className="text-lg text-gray-300 mb-6 flex items-center gap-2">
                                    <Link className="h-5 w-5" />
                                    Enlaces y Atajos
                                </h3>

                                <ShortcutSection title="Mañana" timeKey="morning" />
                                <ShortcutSection title="Tarde" timeKey="afternoon" />
                                <ShortcutSection title="Noche" timeKey="night" />
                            </div>
                        </div>

                        <button
                            onClick={handleSave}
                            className="mt-8 w-full py-4 bg-blue-600 hover:bg-blue-500 rounded-xl text-white font-bold tracking-wide transition-colors flex items-center justify-center gap-2 shadow-lg"
                        >
                            <Save className="h-5 w-5" />
                            Guardar cambios
                        </button>
                    </div>
                </div>,
                document.body
            )}
        </>
    );
};

export default SettingsModal;
