import React from 'react';
import { motion } from 'motion/react';
import { Receipt, Search, Filter, ArrowLeft, Download, Eye, FileText, CheckCircle2, AlertTriangle } from 'lucide-react';

interface VouchersProps {
  selectedId?: string | null;
}

export const Vouchers: React.FC<VouchersProps> = ({ selectedId }) => {
  const vouchers = [
    { f: 'CAL-9821', j: 'Norte - San Isidro', h: '15 Bultos', g: 'Tarde (35m)', client: 'Distribuidora Gamma', date: '27/03/2026', weight: '120kg' },
    { f: 'CAL-7732', j: 'Sur - Avellaneda', h: '8 Bultos', g: 'Tarde (12m)', client: 'Logística Express', date: '27/03/2026', weight: '45kg' },
    { f: 'CAL-1029', j: 'Oeste - Morón', h: '22 Bultos', g: 'Pendiente', client: 'Mercado Central', date: '27/03/2026', weight: '210kg' },
    { f: 'CAL-4451', j: 'Este - Quilmes', h: '5 Bultos', g: 'Pendiente', client: 'Almacenes Unidos', date: '27/03/2026', weight: '30kg' },
    { f: 'CAL-8820', j: 'Norte - Tigre', h: '12 Bultos', g: 'Tarde (50m)', client: 'Ferretería Industrial', date: '27/03/2026', weight: '85kg' },
    { f: 'CAL-5512', j: 'CABA - Palermo', h: '3 Bultos', g: 'Entregado', client: 'Tienda Online X', date: '26/03/2026', weight: '12kg' },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-8"
    >
      <section className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
            <Receipt className="w-4 h-4" />
            <span>Módulo de Comprobantes</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white font-headline">Gestión de Documentación</h1>
          <p className="text-on-surface-variant max-w-xl">Visualización detallada de comprobantes y estados de entrega (Columnas F, J, H, G).</p>
        </div>
        
        <div className="flex gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-on-surface-variant" />
            <input 
              type="text" 
              placeholder="Buscar por Ref (F)..." 
              className="w-full bg-surface-container-low border border-white/10 rounded-lg py-2.5 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <button className="p-2.5 bg-surface-container-low border border-white/10 rounded-lg text-on-surface-variant hover:text-white transition-colors">
            <Filter className="w-5 h-5" />
          </button>
        </div>
      </section>

      <div className="bg-surface-container-low rounded-2xl border border-white/5 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-high border-b border-white/10">
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Referencia (F)</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Destino (J)</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Carga (H)</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Estado (G)</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant">Cliente</th>
                <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-on-surface-variant text-right">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {vouchers.map((v) => (
                <tr 
                  key={v.f} 
                  className={`hover:bg-white/5 transition-colors group ${selectedId === v.f ? 'bg-primary/10 border-l-4 border-primary' : ''}`}
                >
                  <td className="px-6 py-5">
                    <span className="font-black text-primary tracking-tighter">{v.f}</span>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{v.j}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase">{v.date}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-white">{v.h}</span>
                      <span className="text-[10px] text-on-surface-variant uppercase">{v.weight}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className={`text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-wider ${
                      v.g.includes('Tarde') ? 'bg-error-container text-error' : 
                      v.g === 'Pendiente' ? 'bg-tertiary-container text-tertiary' : 
                      'bg-secondary-container text-secondary'
                    }`}>
                      {v.g}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-on-surface-variant font-medium">
                    {v.client}
                  </td>
                  <td className="px-6 py-5 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-white/10 rounded-lg text-primary transition-colors">
                        <Eye className="w-4 h-4" />
                      </button>
                      <button className="p-2 hover:bg-white/10 rounded-lg text-on-surface-variant transition-colors">
                        <Download className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <FileText className="text-primary w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-white">452</span>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Documentos hoy</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-secondary/10 rounded-full flex items-center justify-center">
            <CheckCircle2 className="text-secondary w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-white">380</span>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Firmados digitalmente</span>
          </div>
        </div>
        <div className="bg-surface-container-low p-6 rounded-xl border border-white/5 flex items-center gap-4">
          <div className="w-12 h-12 bg-error/10 rounded-full flex items-center justify-center">
            <AlertTriangle className="text-error w-6 h-6" />
          </div>
          <div>
            <span className="block text-2xl font-black text-white">12</span>
            <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Discrepancias</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
