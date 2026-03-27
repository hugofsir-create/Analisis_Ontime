import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Truck, Clock, AlertTriangle, ArrowUpRight, ArrowDownRight, Package, Users, MapPin, Filter, Search } from 'lucide-react';

export const Dashboard: React.FC<{ onVoucherClick?: (id: string) => void }> = ({ onVoucherClick }) => {
  const [activeFilter, setActiveFilter] = useState<'tarde' | 'pendiente'>('tarde');

  const mockDeliveries = [
    { id: 'CAL-9821', client: 'Distribuidora Gamma', zone: 'Norte', time: '14:20', delay: '35 min', status: 'tarde', f: 'CAL-9821', j: 'Norte - San Isidro', h: '15 Bultos', g: 'Tarde' },
    { id: 'CAL-7732', client: 'Logística Express', zone: 'Sur', time: '15:45', delay: '12 min', status: 'tarde', f: 'CAL-7732', j: 'Sur - Avellaneda', h: '8 Bultos', g: 'Tarde' },
    { id: 'CAL-1029', client: 'Mercado Central', zone: 'Oeste', time: '16:00', delay: '-', status: 'pendiente', f: 'CAL-1029', j: 'Oeste - Morón', h: '22 Bultos', g: 'Pendiente' },
    { id: 'CAL-4451', client: 'Almacenes Unidos', zone: 'Este', time: '16:30', delay: '-', status: 'pendiente', f: 'CAL-4451', j: 'Este - Quilmes', h: '5 Bultos', g: 'Pendiente' },
    { id: 'CAL-8820', client: 'Ferretería Industrial', zone: 'Norte', time: '14:10', delay: '50 min', status: 'tarde', f: 'CAL-8820', j: 'Norte - Tigre', h: '12 Bultos', g: 'Tarde' },
  ];

  const filteredDeliveries = mockDeliveries.filter(d => d.status === activeFilter);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-10"
    >
      <section>
        <p className="text-primary font-medium uppercase tracking-widest text-xs mb-2">Operational Overview</p>
        <h2 className="text-4xl md:text-5xl font-black tracking-tight text-white">Main Performance Hub</h2>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between min-h-[180px] border border-white/5 shadow-lg">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant font-medium text-sm tracking-tight uppercase">Entregas</span>
            <Truck className="text-secondary w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">85%</span>
              <span className="text-secondary font-bold text-sm flex items-center gap-0.5">
                <ArrowUpRight className="w-4 h-4" /> 2.4%
              </span>
            </div>
            <div className="w-full h-1 bg-white/5 mt-4 rounded-full overflow-hidden">
              <div className="h-full bg-secondary w-[85%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between min-h-[180px] border border-white/5 shadow-lg">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant font-medium text-sm tracking-tight uppercase">On-Time</span>
            <Clock className="text-tertiary w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">72%</span>
              <span className="text-error font-bold text-sm flex items-center gap-0.5">
                <ArrowDownRight className="w-4 h-4" /> 1.2%
              </span>
            </div>
            <div className="w-full h-1 bg-white/5 mt-4 rounded-full overflow-hidden">
              <div className="h-full bg-tertiary w-[72%]"></div>
            </div>
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between min-h-[180px] border border-white/5 shadow-lg">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant font-medium text-sm tracking-tight uppercase">Paquetes</span>
            <Package className="text-primary w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">12.4k</span>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 font-medium italic">Total procesado hoy</p>
          </div>
        </div>

        <div className="bg-surface-container-low p-8 rounded-xl flex flex-col justify-between min-h-[180px] border border-white/5 shadow-lg">
          <div className="flex justify-between items-start">
            <span className="text-on-surface-variant font-medium text-sm tracking-tight uppercase">Conductores</span>
            <Users className="text-secondary w-6 h-6" />
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-black tracking-tighter text-white">142</span>
            </div>
            <p className="text-xs text-on-surface-variant mt-4 font-medium italic">Activos en ruta</p>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 bg-surface-container-low p-8 rounded-xl border border-white/5 flex flex-col">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <h3 className="text-xl font-bold tracking-tight text-white">Seguimiento de Entregas</h3>
            <div className="flex bg-surface-container-highest p-1 rounded-lg border border-white/5">
              <button 
                onClick={() => setActiveFilter('tarde')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeFilter === 'tarde' ? 'bg-error text-white shadow-lg' : 'text-on-surface-variant hover:text-white'}`}
              >
                Tarde
              </button>
              <button 
                onClick={() => setActiveFilter('pendiente')}
                className={`px-4 py-1.5 rounded-md text-xs font-bold transition-all ${activeFilter === 'pendiente' ? 'bg-tertiary text-white shadow-lg' : 'text-on-surface-variant hover:text-white'}`}
              >
                Pendientes
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-hidden">
            <div className="space-y-3">
              {filteredDeliveries.map((delivery, i) => (
                <motion.div 
                  key={delivery.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => onVoucherClick?.(delivery.id)}
                  className="flex items-center justify-between p-4 bg-surface-container-high rounded-xl border border-white/5 hover:border-primary/20 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${delivery.status === 'tarde' ? 'bg-error/10 text-error' : 'bg-tertiary/10 text-tertiary'}`}>
                      {delivery.status === 'tarde' ? <AlertTriangle className="w-5 h-5" /> : <Clock className="w-5 h-5" />}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-white">{delivery.f}</span>
                        <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 bg-white/5 rounded text-on-surface-variant">{delivery.j}</span>
                      </div>
                      <div className="flex gap-3 text-[10px] text-on-surface-variant font-medium mt-1">
                        <span className="flex items-center gap-1"><Package className="w-3 h-3" /> {delivery.h}</span>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {delivery.client}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="block font-bold text-white text-sm">{delivery.time}</span>
                    {delivery.status === 'tarde' && (
                      <span className="text-[10px] font-bold text-error uppercase tracking-wider">+{delivery.delay}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          <button 
            onClick={() => onVoucherClick?.('')}
            className="w-full mt-6 py-3 text-[10px] font-bold text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors uppercase tracking-widest"
          >
            Ver monitor de flota completo
          </button>
        </div>

        <div className="lg:col-span-2 bg-surface-container-low p-8 rounded-xl border border-white/5 flex flex-col">
          <h3 className="text-xl font-bold tracking-tight text-white mb-10">Estado de Comprobantes</h3>
          <div className="flex-1 flex flex-col justify-center items-center">
            <div className="relative w-48 h-48 rounded-full flex items-center justify-center bg-surface-container-highest overflow-hidden shadow-2xl">
              <div className="absolute inset-0" style={{ background: 'conic-gradient(#88d982 0% 60%, #ffb77a 60% 85%, #ffb4ab 85% 100%)' }} />
              <div className="w-32 h-32 bg-surface-container-low rounded-full flex flex-col items-center justify-center z-10 border border-white/5">
                <span className="text-3xl font-black text-white tracking-tighter">1.2k</span>
                <span className="text-[10px] font-bold uppercase text-on-surface-variant tracking-widest">Total</span>
              </div>
              
              {/* Porcentajes sobre el gráfico */}
              <div className="absolute top-8 right-8 z-20 bg-secondary/90 text-surface text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-lg">60%</div>
              <div className="absolute bottom-10 right-4 z-20 bg-tertiary/90 text-surface text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-lg">25%</div>
              <div className="absolute bottom-12 left-8 z-20 bg-error/90 text-surface text-[10px] font-black px-1.5 py-0.5 rounded-full shadow-lg">15%</div>
            </div>
            <div className="mt-8 grid grid-cols-1 gap-3 w-full">
              {[
                { label: 'Entregado', value: '60%', color: 'bg-secondary', count: '720' },
                { label: 'Pendiente', value: '25%', color: 'bg-tertiary', count: '300' },
                { label: 'Vencido', value: '15%', color: 'bg-error', count: '180' }
              ].map((item, i) => (
                <div key={i} className="flex justify-between items-center text-xs font-medium bg-surface-container-highest p-3 rounded-lg border border-white/5 hover:bg-surface-container-high transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full ${item.color} shadow-[0_0_8px_rgba(0,0,0,0.3)]`} />
                    <span className="text-on-surface font-bold">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-on-surface-variant text-[10px]">{item.count} docs</span>
                    <span className="font-black text-white bg-white/5 px-2 py-0.5 rounded">{item.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-primary-container text-white p-10 rounded-xl flex flex-col md:flex-row items-center gap-12 overflow-hidden relative border border-white/10 shadow-2xl">
        <div className="absolute right-0 top-0 w-64 h-64 bg-primary opacity-20 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2" />
        <div className="z-10 flex-1">
          <h4 className="text-3xl font-black tracking-tight mb-4">Optimización de Ruta</h4>
          <p className="text-primary text-lg max-w-md opacity-80 leading-relaxed">
            Basado en los datos de esta semana, se sugiere una reestructuración de la Zona Norte para reducir el tiempo de tránsito en un 12%.
          </p>
          <button className="mt-8 px-8 py-3 bg-secondary text-surface font-bold rounded-full hover:brightness-110 transition-all active:scale-95">
            Ver Informe de IA
          </button>
        </div>
        <div className="z-10 w-full md:w-1/2 h-64 rounded-xl overflow-hidden bg-white/5 backdrop-blur-md p-4 border border-white/10">
          <img 
            alt="Logistics Map" 
            className="w-full h-full object-cover rounded-lg opacity-80" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAXpPRIr-v1Mz2jaPN6ktVOj8bKPNB-RvEN62H9tulfkYRkdk36yo9tGah4TdlwOSM8rC-4Z6QAPMonc6JtRAIV-OHz42oTQUCp_Mw3_Tmha2PSY_WwnfMAFHCPANGI2yK_ORrCqDDJy7q3ndWkxr2UW3d0kknEDOpzWe8VzLo3z3k3YfaWpHP9FQPZb3w9w9sJ93eo4sC77oCsFKXfmMI19mHcQPHDm-HvMmKPX1HgT51ZRPAB2S8pdGAa6cnGAhDaweF5ldA0JRda" 
            referrerPolicy="no-referrer"
          />
        </div>
      </section>
    </motion.div>
  );
};
