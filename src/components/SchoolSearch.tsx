import { useState } from 'react';
import * as motion from 'motion/react-client';
import { Magnifer } from '@solar-icons/react';

export function SchoolSearch({ setView }: { setView: (view: 'home' | 'search' | 'register' | 'privacy' | 'terms' | 'cookies') => void }) {
  const [searchTerm, setSearchTerm] = useState('');
  
  // Dummy data for schools
  const schools = [
    { id: 1, name: 'I.E 6049 Ricardo Palma', location: 'Surquillo, Lima' },
    { id: 2, name: 'Colegio Cruz Saco', location: 'Lince, Lima' },
    { id: 3, name: 'Colegio San José', location: 'Miraflores, Lima' },
    { id: 4, name: 'I.E. Emblematica Melitón Carvajal', location: 'Lince, Lima' },
    { id: 5, name: 'Colegio Trilce', location: 'Los Olivos, Lima' },
  ];

  const filteredSchools = searchTerm.trim() === '' 
    ? [] 
    : schools.filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="min-h-[calc(100vh-80px)] bg-slate-50 dark:bg-[#0A0F1C] flex flex-col items-center justify-center py-12 px-4 sm:px-6">
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl mx-auto flex flex-col items-center"
      >
        {/* Illustration Placeholder representing the School Search concept */}
        <div className="mb-10 w-full max-w-[400px]">
          <svg className="w-full h-auto text-slate-300 dark:text-slate-800" viewBox="0 0 500 350" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="150" y="50" width="200" height="300" rx="20" stroke="currentColor" strokeWidth="8"/>
            <rect x="175" y="100" width="150" height="15" rx="7.5" fill="currentColor"/>
            <rect x="175" y="130" width="100" height="15" rx="7.5" fill="currentColor"/>
            {/* Person Left */}
            <circle cx="100" cy="180" r="30" stroke="currentColor" strokeWidth="8"/>
            <path d="M70 280C70 240 130 240 130 280" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
            {/* Person Right */}
            <circle cx="400" cy="150" r="30" stroke="currentColor" strokeWidth="8"/>
            <path d="M370 250C370 210 430 210 430 250" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
            <path d="M125 170L180 130" stroke="currentColor" strokeWidth="8" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="w-full relative">
          <div className="relative flex items-center">
            <Magnifer size={24} className="absolute left-6 text-slate-400" />
            <input 
              type="text" 
              placeholder="Busca tu colegio..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-16 pr-6 py-5 rounded-full border-2 border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111A30] text-lg text-slate-900 dark:text-white focus:outline-none focus:border-brand dark:focus:border-brand shadow-sm transition-all"
            />
          </div>

          {searchTerm && (
            <div className="absolute top-full left-0 w-full mt-2 bg-white dark:bg-[#15203A] rounded-2xl shadow-xl border border-slate-100 dark:border-white/5 overflow-hidden z-20">
              {filteredSchools.length > 0 ? (
                <ul>
                  {filteredSchools.map(school => (
                    <li key={school.id}>
                      <button className="w-full text-left px-6 py-4 hover:bg-slate-50 dark:hover:bg-white/5 transition-colors border-b border-slate-50 dark:border-white/5 last:border-0 flex flex-col">
                        <span className="font-bold text-slate-900 dark:text-white">{school.name}</span>
                        <span className="text-sm text-slate-500">{school.location}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="px-6 py-8 text-center text-slate-500">
                  No se encontraron colegios con "{searchTerm}"
                </div>
              )}
            </div>
          )}
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center gap-6">
          <span className="text-slate-500 dark:text-slate-400 text-lg">¿No encontraste tu colegio?</span>
          <button 
            onClick={() => setView('register')}
            className="px-8 py-3 rounded-full border-2 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-bold hover:border-brand dark:hover:border-brand hover:text-brand transition-colors text-lg"
          >
            Crea tu colegio
          </button>
        </div>
      </motion.div>
    </div>
  );
}
