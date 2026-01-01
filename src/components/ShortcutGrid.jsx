import React from 'react';
import * as Icons from 'lucide-react';

const ShortcutGrid = ({ shortcuts }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 w-full max-w-2xl px-4">
            {shortcuts.map((shortcut) => {
                const IconComponent = Icons[shortcut.icon] || Icons.Link;

                return (
                    <a
                        key={shortcut.id}
                        href={shortcut.url}
                        className="group flex flex-col items-center justify-center p-6 bg-white/5 backdrop-blur-sm 
                       rounded-2xl border border-white/10 hover:bg-white/15 hover:border-white/30 
                       hover:scale-105 transition-all duration-300 shadow-md"
                    >
                        <div className="p-3 bg-white/10 rounded-full mb-3 group-hover:bg-white/20 transition-colors">
                            <IconComponent className="h-8 w-8 text-white/80 group-hover:text-white" />
                        </div>
                        <span className="text-sm font-medium text-white/70 group-hover:text-white tracking-wide">
                            {shortcut.name}
                        </span>
                    </a>
                );
            })}
        </div>
    );
};

export default ShortcutGrid;
