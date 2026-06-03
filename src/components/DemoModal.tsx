import { useState } from 'react';
import { X } from 'lucide-react';

interface DemoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function DemoModal({ isOpen, onClose }: DemoModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-slate-900 rounded-2xl w-full max-w-lg p-6 sm:p-8 relative shadow-2xl border border-slate-100 dark:border-slate-800 transition-all">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 dark:hover:text-white bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 rounded-full transition-colors z-10"
        >
          <X size={20} />
        </button>
        <h3 className="text-2xl font-semibold mb-6 text-[#202741] dark:text-white">Realiza tu solicitud</h3>
        
        <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); onClose(); }}>
          <div>
            <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="Nombre y Apellido *" />
          </div>
          <div>
            <input type="text" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="Institución / Empresa *" />
          </div>
          <div>
            <select defaultValue="" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm appearance-none cursor-pointer">
              <option value="" disabled>Escoge una opción</option>
              <option value="directivo">Directivo</option>
              <option value="docente">Docente</option>
              <option value="administrativo">Administrativo</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          <div>
            <input type="tel" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="Teléfono / Celular *" />
          </div>
          <div>
            <input type="email" required className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm" placeholder="Correo *" />
          </div>
          
          <div className="mt-2 text-sm font-semibold text-[#202741] dark:text-white">¿Cómo nos encontraste?</div>
          <div>
            <select defaultValue="" className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm appearance-none cursor-pointer">
              <option value="" disabled>Escoge una opción</option>
              <option value="google">Búsqueda en Google</option>
              <option value="redes_sociales">Redes Sociales</option>
              <option value="referencia">Referencia / Recomendación</option>
              <option value="otro">Otro</option>
            </select>
          </div>
          
          <div>
            <textarea rows={3} className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-[#F8F9FA] dark:bg-slate-800/50 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-transparent text-sm resize-none" placeholder="Escriba aquí su consulta..."></textarea>
          </div>
          <button type="submit" className="w-32 bg-[#0044CC] text-white font-bold py-3 rounded-xl mt-2 hover:bg-[#003399] transition-colors shadow-lg shadow-[#0044CC]/20">
            ENVIAR
          </button>
        </form>
      </div>
    </div>
  );
}
