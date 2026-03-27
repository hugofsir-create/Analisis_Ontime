import React from 'react';
import { motion } from 'motion/react';
import { Search, CheckCircle2, Clock, FileText, Filter } from 'lucide-react';

export const Insights: React.FC = () => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-2">
          <p className="text-primary font-semibold tracking-widest text-xs uppercase">Comprobantes Monitor</p>
          <h1 className="text-4xl font-black text-white tracking-tighter">Análisis de Recibos</h1>
        </div>
        <div className="relative w-full md:w-96">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-on-surface-variant w-5 h-5" />
          <input 
            type="text" 
            placeholder="Buscar por número de guía o cliente..." 
            className="w-full pl-12 pr-4 py-3 bg-surface-container-low border border-white/5 rounded-xl text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all shadow-lg"
          />
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-secondary/10 rounded-lg flex items-center justify-center">
              <CheckCircle2 className="text-secondary w-6 h-6" />
            </div>
            <span className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">A Tiempo</span>
          </div>
          <p className="text-3xl font-black text-white">842</p>
          <p className="text-xs text-on-surface-variant mt-2">Comprobantes validados hoy</p>
        </div>

        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-tertiary/10 rounded-lg flex items-center justify-center">
              <Clock className="text-tertiary w-6 h-6" />
            </div>
            <span className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">Demorados</span>
          </div>
          <p className="text-3xl font-black text-white">128</p>
          <p className="text-xs text-on-surface-variant mt-2">Requieren atención inmediata</p>
        </div>

        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 shadow-lg">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
              <FileText className="text-primary w-6 h-6" />
            </div>
            <span className="text-on-surface-variant font-bold text-xs uppercase tracking-wider">Total</span>
          </div>
          <p className="text-3xl font-black text-white">970</p>
          <p className="text-xs text-on-surface-variant mt-2">Procesados en el turno actual</p>
        </div>
      </section>

      <div className="bg-surface-container-low rounded-xl border border-white/5 overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-white/5 flex justify-between items-center bg-surface-container-high">
          <h3 className="font-black text-white uppercase tracking-widest text-sm">Listado de Comprobantes Recientes</h3>
          <Filter className="text-on-surface-variant w-5 h-5 cursor-pointer hover:text-primary transition-colors" />
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-lowest/50 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-white/5">
                <th className="px-6 py-4">Guía</th>
                <th className="px-6 py-4">Cliente</th>
                <th className="px-6 py-4">Estado</th>
                <th className="px-6 py-4">Motivo Retraso</th>
                <th className="px-6 py-4">Acción</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { id: 'TRK-9021', client: 'Retail Global S.A.', status: 'Entregado', delay: '-', color: 'text-secondary' },
                { id: 'TRK-4432', client: 'Logística Express', status: 'Demorado', delay: 'Congestión Nodo Sur', color: 'text-tertiary' },
                { id: 'TRK-1120', client: 'Tech Solutions', status: 'Entregado', delay: '-', color: 'text-secondary' },
                { id: 'TRK-8871', client: 'Alimentos del Norte', status: 'Crítico', delay: 'Falla Mecánica', color: 'text-error' },
                { id: 'TRK-5562', client: 'Construcciones ABC', status: 'Entregado', delay: '-', color: 'text-secondary' }
              ].map((row, i) => (
                <tr key={i} className="hover:bg-white/5 transition-colors group">
                  <td className="px-6 py-4 font-bold text-primary text-sm">{row.id}</td>
                  <td className="px-6 py-4 text-on-surface text-sm font-medium">{row.client}</td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-black px-2 py-1 rounded uppercase tracking-wider bg-surface-container-highest ${row.color}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-on-surface-variant text-xs italic">{row.delay}</td>
                  <td className="px-6 py-4">
                    <button className="text-primary hover:underline text-xs font-bold uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                      Detalles
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
};
