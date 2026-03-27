import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CloudUpload, Info, CheckCircle2, AlertCircle, FileSpreadsheet } from 'lucide-react';

export const Upload: React.FC = () => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setProgress(0);
      setIsProcessing(false);
    }
  };

  const handleProcess = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedFile) return;
    
    setIsProcessing(true);
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += 5;
      setProgress(currentProgress);
      if (currentProgress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setIsProcessing(false);
          setSelectedFile(null);
          alert('Archivo procesado con éxito. Los indicadores han sido actualizados.');
        }, 500);
      }
    }, 100);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-4xl mx-auto"
    >
      <section className="mb-12">
        <p className="text-secondary font-semibold tracking-widest text-xs uppercase mb-2">Data Engine</p>
        <h1 className="text-5xl font-black text-primary tracking-tighter mb-4">Importación de Datos</h1>
        <p className="text-on-surface-variant max-w-2xl leading-relaxed">
          Gestione la integridad estructural de sus activos logísticos. Cargue archivos Excel para procesar registros masivos con validación de precisión en tiempo real.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7 space-y-10">
          <div className="bg-surface-container-low p-1 rounded-xl shadow-lg border border-white/5">
            <div 
              onClick={handleButtonClick}
              className="border-2 border-dashed border-white/10 rounded-xl p-12 flex flex-col items-center justify-center text-center hover:bg-surface-container-high transition-colors duration-300 group cursor-pointer"
            >
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept=".xlsx, .xls, .csv"
              />
              
              {selectedFile ? (
                <div className="flex flex-col items-center animate-in fade-in zoom-in duration-300 w-full">
                  <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mb-6 border border-secondary/20">
                    <FileSpreadsheet className="text-secondary w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{selectedFile.name}</h3>
                  <p className="text-on-surface-variant text-sm mb-6">
                    {(selectedFile.size / 1024 / 1024).toFixed(2)} MB • {isProcessing ? `Procesando ${progress}%` : 'Listo para procesar'}
                  </p>
                  
                  {isProcessing && (
                    <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden mb-6">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        className="h-full bg-secondary"
                      />
                    </div>
                  )}

                  <div className="flex gap-4">
                    {!isProcessing && (
                      <>
                        <button 
                          onClick={(e) => { e.stopPropagation(); setSelectedFile(null); }}
                          className="text-on-surface-variant text-xs font-bold uppercase tracking-widest hover:text-white transition-colors"
                        >
                          Cambiar
                        </button>
                        <button 
                          onClick={handleProcess}
                          className="bg-secondary text-surface font-bold px-6 py-2 rounded-lg hover:brightness-110 transition-all shadow-lg shadow-secondary/20"
                        >
                          Procesar Ahora
                        </button>
                      </>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 border border-primary/20">
                    <CloudUpload className="text-primary w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-on-surface mb-2">Arrastre su archivo Excel</h3>
                  <p className="text-on-surface-variant text-sm mb-8">Formatos compatibles: .xlsx, .csv (Máx. 50MB)</p>
                  <button className="bg-primary text-surface font-bold px-8 py-3 rounded-lg hover:brightness-110 active:scale-95 transition-all">
                    Seleccionar Archivo
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="bg-surface-container-low p-8 rounded-xl flex items-center justify-between border border-white/5">
            <div className="flex items-center gap-6">
              <div className="relative w-20 h-20">
                <svg className="w-full h-full transform -rotate-90">
                  <circle className="text-surface-container-highest" cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeWidth="6" />
                  <motion.circle 
                    initial={{ strokeDashoffset: 213.6 }}
                    animate={{ strokeDashoffset: 64.08 }}
                    className="text-secondary" 
                    cx="40" cy="40" fill="transparent" r="34" stroke="currentColor" strokeDasharray="213.6" strokeWidth="6" 
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold text-on-surface">70%</span>
                </div>
              </div>
              <div>
                <h4 className="text-lg font-bold text-primary">Procesando registros...</h4>
                <p className="text-sm text-on-surface-variant">shipment_logs_march_v2.xlsx</p>
              </div>
            </div>
            <div className="text-right">
              <span className="block text-2xl font-black text-primary tracking-tighter">1,420 / 2,000</span>
              <span className="text-[10px] uppercase font-bold text-on-surface-variant tracking-widest">Registros validados</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="bg-surface-container-low p-8 rounded-xl h-full border border-white/5 shadow-lg">
            <div className="flex justify-between items-end mb-8">
              <h2 className="text-2xl font-bold text-primary tracking-tight">Últimas Importaciones</h2>
              <span className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest pb-1">Historial 30 días</span>
            </div>
            <div className="space-y-4">
              {[
                { name: 'master_fleet_data.xlsx', status: 'PROCESADO', date: '12 Oct, 2023', count: '12,450', success: true },
                { name: 'q3_inventory_draft.csv', status: 'ERROR', date: '10 Oct, 2023', error: '#452', success: false },
                { name: 'driver_logs_backup.xlsx', status: 'PROCESADO', date: '08 Oct, 2023', count: '890', success: true }
              ].map((item, i) => (
                <div key={i} className="bg-surface-container-high p-5 rounded-xl flex flex-col gap-4 border border-white/5">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${item.success ? 'bg-secondary' : 'bg-error'}`} />
                      <span className="font-bold text-on-surface text-sm truncate max-w-[150px]">{item.name}</span>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${item.success ? 'bg-secondary-container text-secondary' : 'bg-error-container text-error'}`}>
                      {item.status}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <div className="flex flex-col">
                      <span className="text-on-surface-variant">Fecha</span>
                      <span className="font-medium">{item.date}</span>
                    </div>
                    <div className="flex flex-col text-right">
                      <span className="text-on-surface-variant">{item.success ? 'Registros' : 'Fallo en línea'}</span>
                      <span className="font-medium">{item.success ? item.count : item.error}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 text-[10px] font-bold text-primary border border-primary/20 rounded-lg hover:bg-primary/5 transition-colors uppercase tracking-widest">
              Ver todo el historial
            </button>
          </div>
        </div>
      </div>

      <div className="mt-16 flex items-start gap-4 p-6 bg-surface-container-low rounded-xl border-l-4 border-primary shadow-lg border border-y-white/5 border-r-white/5">
        <Info className="text-primary w-6 h-6" />
        <div>
          <p className="text-sm font-bold text-primary mb-1 uppercase tracking-wider">Nota de Integridad</p>
          <p className="text-sm text-on-surface-variant leading-relaxed">
            El sistema aplica automáticamente reglas de normalización de datos. Si su archivo contiene discrepancias en los códigos postales o identificadores de flota, se marcarán para revisión manual después de la carga inicial.
          </p>
        </div>
      </div>
    </motion.div>
  );
};
