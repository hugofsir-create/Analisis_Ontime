import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, BarChart3, Gavel, CalendarDays, FileText, Download } from 'lucide-react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export const Reports: React.FC = () => {
  const reportRef = useRef<HTMLDivElement>(null);

  const exportToPDF = async () => {
    if (!reportRef.current) return;
    
    const canvas = await html2canvas(reportRef.current, {
      scale: 2,
      useCORS: true,
      backgroundColor: '#0b1326'
    });
    
    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgProps = pdf.getImageProperties(imgData);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
    
    pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    pdf.save('reporte-analisis-ontime.pdf');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-10"
      ref={reportRef}
    >
      <section className="flex justify-between items-end">
        <div className="space-y-2">
          <h1 className="text-4xl font-black tracking-tight text-white font-headline">Reporte de Indicadores</h1>
          <p className="text-on-surface-variant font-medium">Análisis de rendimiento y control de deficiencias operativas.</p>
        </div>
        <button 
          onClick={exportToPDF}
          className="flex items-center gap-2 px-6 py-3 bg-primary text-surface font-bold rounded-lg hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-primary/20"
        >
          <Download className="w-5 h-5" />
          Exportar PDF
        </button>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-surface-container-low p-8 rounded-xl border border-white/5 relative overflow-hidden shadow-lg">
          <div className="absolute top-0 right-0 p-6">
            <CheckCircle2 className="text-secondary w-12 h-12 opacity-10" />
          </div>
          <div className="relative z-10 space-y-4">
            <h2 className="text-on-surface-variant text-sm font-semibold uppercase tracking-widest">On-Time Delivery (Global)</h2>
            <div className="flex items-baseline gap-2">
              <span className="text-6xl font-black tracking-tighter text-primary">94.2%</span>
              <span className="text-secondary font-bold text-lg">↑ 2.4%</span>
            </div>
            <div className="pt-4 grid grid-cols-2 gap-8">
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase">Con Turno</p>
                <p className="text-2xl font-bold text-white">97.8%</p>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-secondary w-[97.8%]"></div>
                </div>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-on-surface-variant font-bold uppercase">Sin Turno</p>
                <p className="text-2xl font-bold text-tertiary">82.5%</p>
                <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-tertiary w-[82.5%]"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-primary-container text-white p-8 rounded-xl flex flex-col justify-between shadow-lg border border-white/10">
          <div>
            <BarChart3 className="text-secondary w-8 h-8 mb-4" />
            <h3 className="text-xl font-black leading-tight">Optimización de Programación</h3>
          </div>
          <p className="text-primary text-sm leading-relaxed opacity-80">
            Las entregas <span className="text-secondary font-bold">Con Turno</span> mantienen una ventaja competitiva del 15.3% sobre la demanda espontánea. Se recomienda incentivar la reserva previa.
          </p>
        </div>
      </section>

      <section className="bg-surface-container-low p-8 rounded-xl border border-white/5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <div className="space-y-1">
            <h3 className="text-2xl font-black tracking-tight text-white">Evolución de Entregas</h3>
            <p className="text-on-surface-variant text-sm">Últimos 30 días de operación</p>
          </div>
          <div className="flex gap-2">
            <span className="px-4 py-1.5 bg-surface-container-highest rounded-full text-xs font-bold text-on-surface flex items-center gap-2 border border-white/5">
              <span className="w-2 h-2 rounded-full bg-secondary"></span> Con Turno
            </span>
            <span className="px-4 py-1.5 bg-surface-container-highest rounded-full text-xs font-bold text-on-surface flex items-center gap-2 border border-white/5">
              <span className="w-2 h-2 rounded-full bg-tertiary"></span> Sin Turno
            </span>
          </div>
        </div>
        <div className="h-64 w-full flex items-end gap-1 md:gap-3 px-2">
          {[60, 65, 55, 75, 80, 85, 90, 85, 70, 80, 95, 80].map((h, i) => (
            <div key={i} className="flex-1 bg-surface-container-highest rounded-t-lg h-full relative group overflow-hidden">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{ delay: i * 0.05 }}
                className="absolute bottom-0 w-full bg-secondary/20 group-hover:bg-secondary transition-colors"
              />
            </div>
          ))}
        </div>
        <div className="flex justify-between mt-4 text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">
          <span>Semana 01</span>
          <span>Semana 02</span>
          <span>Semana 03</span>
          <span>Hoy</span>
        </div>
      </section>

      <section className="space-y-6 pb-12">
        <h3 className="text-2xl font-black tracking-tight text-white">Deficiencias Identificadas</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-error shadow-lg border border-y-white/5 border-r-white/5 space-y-3">
            <div className="flex justify-between items-start">
              <Gavel className="text-error w-6 h-6" />
              <span className="bg-error-container text-error text-[10px] font-black px-2 py-1 rounded">CRÍTICO</span>
            </div>
            <div>
              <h4 className="font-bold text-on-surface">Retraso en Carga</h4>
              <p className="text-on-surface-variant text-sm mt-1">Impacto en 42 envíos esta semana.</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-tertiary shadow-lg border border-y-white/5 border-r-white/5 space-y-3">
            <div className="flex justify-between items-start">
              <CalendarDays className="text-tertiary w-6 h-6" />
              <span className="bg-tertiary-container text-white text-[10px] font-black px-2 py-1 rounded">ALTO</span>
            </div>
            <div>
              <h4 className="font-bold text-on-surface">Incumplimiento de Turno</h4>
              <p className="text-on-surface-variant text-sm mt-1">12% de las citas no se presentaron a tiempo.</p>
            </div>
          </div>

          <div className="bg-surface-container-low p-6 rounded-xl border-l-4 border-primary shadow-lg border border-y-white/5 border-r-white/5 space-y-3">
            <div className="flex justify-between items-start">
              <FileText className="text-primary w-6 h-6" />
              <span className="bg-primary-container text-white text-[10px] font-black px-2 py-1 rounded">MODERADO</span>
            </div>
            <div>
              <h4 className="font-bold text-on-surface">Errores en Comprobante</h4>
              <p className="text-on-surface-variant text-sm mt-1">Discrepancias menores en firmas digitales.</p>
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
