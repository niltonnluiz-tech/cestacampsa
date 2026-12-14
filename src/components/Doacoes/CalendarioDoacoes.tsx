import React, { useState } from 'react';
import { 
  Calendar as CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Package, 
  CheckCircle2, 
  AlertTriangle, 
  CalendarDays,
  User,
  Plus
} from 'lucide-react';
import { DoacaoCesta, StatusDoacao } from '../../types';

interface CalendarioDoacoesProps {
  doacoes: DoacaoCesta[];
  onSelectDate?: (dateStr: string) => void;
  onOpenNovaDoacao: (datePreset?: string) => void;
}

export const CalendarioDoacoes: React.FC<CalendarioDoacoesProps> = ({
  doacoes,
  onSelectDate,
  onOpenNovaDoacao
}) => {
  const [currentDate, setCurrentDate] = useState(new Date(2026, 7, 20)); // Agosto de 2026
  const [viewMode, setViewMode] = useState<'mensal' | 'semanal' | 'diario'>('mensal');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
    'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
  ];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleToday = () => {
    setCurrentDate(new Date());
  };

  // Group donations by YYYY-MM-DD
  const doacoesByDate: { [key: string]: DoacaoCesta[] } = {};
  doacoes.forEach(d => {
    if (!doacoesByDate[d.dataDoacao]) {
      doacoesByDate[d.dataDoacao] = [];
    }
    doacoesByDate[d.dataDoacao].push(d);
  });

  const todayStr = '2026-08-20';

  // Build calendar matrix
  const daysArray = [];
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    daysArray.push(d);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-5 space-y-4">
      
      {/* Calendar Header & View Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-blue-50 text-blue-900 border border-blue-200">
            <CalendarDays className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-extrabold text-base text-slate-900 font-display">
              Calendário de Distribuição de Cestas
            </h3>
            <p className="text-xs text-slate-500">
              {monthNames[month]} de {year}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* View Mode Buttons */}
          <div className="flex items-center rounded-xl border border-slate-200 p-0.5 bg-slate-50 text-xs">
            <button
              onClick={() => setViewMode('mensal')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${viewMode === 'mensal' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Mensal
            </button>
            <button
              onClick={() => setViewMode('semanal')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${viewMode === 'semanal' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Semanal
            </button>
            <button
              onClick={() => setViewMode('diario')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-colors ${viewMode === 'diario' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-500 hover:text-slate-900'}`}
            >
              Diário
            </button>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1">
            <button
              onClick={handlePrevMonth}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
              title="Mês Anterior"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleToday}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 transition-colors"
            >
              Hoje
            </button>
            <button
              onClick={handleNextMonth}
              className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 transition-colors"
              title="Próximo Mês"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center gap-4 text-xs bg-slate-50 p-2.5 rounded-xl border border-slate-200">
        <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Legenda:</span>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
          <span className="text-slate-700 font-medium">Entregas Realizadas</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
          <span className="text-slate-700 font-medium">Próximas Agendadas</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
          <span className="text-slate-700 font-medium">Entregas Vencidas</span>
        </div>
      </div>

      {/* VIEW: MENSAL */}
      {viewMode === 'mensal' && (
        <div className="grid grid-cols-7 gap-1.5 text-xs">
          {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map((dw, i) => (
            <div key={i} className="text-center font-bold text-slate-500 py-1 text-[11px]">
              {dw}
            </div>
          ))}

          {daysArray.map((day, idx) => {
            if (!day) {
              return <div key={`empty-${idx}`} className="min-h-[85px] bg-slate-50/50 rounded-xl border border-dashed border-slate-100" />;
            }

            const dayPadded = String(day).padStart(2, '0');
            const monthPadded = String(month + 1).padStart(2, '0');
            const dateKey = `${year}-${monthPadded}-${dayPadded}`;
            const isToday = dateKey === todayStr;
            const items = doacoesByDate[dateKey] || [];

            const hasEntregue = items.some(i => i.status === 'Entregue');
            const hasAgendada = items.some(i => i.status === 'Agendada');
            const hasAtrasada = items.some(i => i.status === 'Atrasada');

            return (
              <div
                key={dateKey}
                onClick={() => onSelectDate?.(dateKey)}
                className={`min-h-[85px] p-2 rounded-xl border transition-all flex flex-col justify-between group cursor-pointer ${
                  isToday 
                    ? 'border-blue-500 bg-blue-50/40 ring-1 ring-blue-400' 
                    : hasAtrasada
                    ? 'border-red-300 bg-red-50/30'
                    : items.length > 0
                    ? 'border-slate-300 bg-white hover:border-blue-300'
                    : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`font-bold text-xs ${
                    isToday ? 'bg-blue-900 text-white w-5 h-5 rounded-full flex items-center justify-center' : 'text-slate-800'
                  }`}>
                    {day}
                  </span>
                  
                  {items.length > 0 && (
                    <span className="text-[10px] font-bold text-slate-500">
                      {items.length} un.
                    </span>
                  )}
                </div>

                {/* Badges in Day Slot */}
                <div className="space-y-1 my-1">
                  {items.slice(0, 2).map(item => {
                    let badgeClass = 'bg-slate-100 text-slate-800 border-slate-200';
                    if (item.status === 'Entregue') badgeClass = 'bg-emerald-100 text-emerald-900 border-emerald-300';
                    if (item.status === 'Agendada') badgeClass = 'bg-amber-100 text-amber-900 border-amber-300';
                    if (item.status === 'Atrasada') badgeClass = 'bg-red-100 text-red-900 border-red-300 font-bold';

                    return (
                      <div 
                        key={item.id} 
                        className={`text-[9px] p-1 rounded-md border truncate leading-tight ${badgeClass}`}
                        title={`${item.atendidoNome} - ${item.status}`}
                      >
                        {item.status === 'Atrasada' ? '⚠️ ' : item.status === 'Entregue' ? '✓ ' : '⏳ '}
                        {item.atendidoNome.split(' ')[0]}
                      </div>
                    );
                  })}
                  {items.length > 2 && (
                    <span className="text-[9px] text-slate-500 font-medium pl-1">
                      +{items.length - 2} mais...
                    </span>
                  )}
                </div>

                {/* Hover shortcut */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity text-right">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onOpenNovaDoacao(dateKey);
                    }}
                    className="text-[10px] text-blue-700 font-bold hover:underline"
                  >
                    + Cesta
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* VIEW: SEMANAL & DIÁRIO */}
      {(viewMode === 'semanal' || viewMode === 'diario') && (
        <div className="space-y-3 pt-2">
          <p className="text-xs font-bold text-slate-700">
            {viewMode === 'semanal' ? 'Entregas Previstas para a Semana Selecionada:' : `Programação do Dia: ${monthNames[month]} de ${year}`}
          </p>

          <div className="space-y-2">
            {doacoes.map(d => (
              <div 
                key={d.id}
                className="flex items-center justify-between p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    d.status === 'Entregue' ? 'bg-emerald-100 text-emerald-800' :
                    d.status === 'Atrasada' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    <Package className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900">{d.atendidoNome}</h4>
                    <p className="text-slate-500 text-[11px]">
                      {d.tipoCestaNome} • Turma: {d.atendidoTurma}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    d.status === 'Entregue' ? 'bg-emerald-100 text-emerald-800' :
                    d.status === 'Atrasada' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                  }`}>
                    {d.status} • {d.dataDoacao}
                  </span>
                  <p className="text-[10px] text-slate-400 mt-0.5">Recibo: {d.reciboCodigo}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
};
