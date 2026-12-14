import React from 'react';
import { 
  Users, 
  Package, 
  AlertTriangle, 
  TrendingUp, 
  DollarSign, 
  Calendar, 
  HeartHandshake, 
  CheckCircle2,
  Clock,
  ArrowUpRight,
  ShieldCheck,
  Building2,
  Sparkles,
  Download
} from 'lucide-react';
import { IndicadoresDashboard, Atendido, DoacaoCesta, Usuario } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';

interface DashboardViewProps {
  indicadores: IndicadoresDashboard;
  atendidos: Atendido[];
  doacoes: DoacaoCesta[];
  currentUser: Usuario;
  onNavigateTo: (tab: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  indicadores,
  atendidos,
  doacoes,
  currentUser,
  onNavigateTo
}) => {
  const doacoesAtrasadas = doacoes.filter(d => d.status === 'Atrasada');

  const handleExportResumoPDF = () => {
    PdfReportService.gerarRelatorioIndicadores(indicadores, atendidos, doacoes, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'estatisticas', 'dashboard', 'Relatório Estatístico e Gerencial em PDF exportado a partir do Dashboard.');
  };

  return (
    <div className="space-y-6">
      
      {/* Executive Welcome & Overview Header */}
      <div className="bg-gradient-to-r from-blue-900 via-slate-900 to-indigo-950 p-6 rounded-3xl text-white shadow-md relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-400/30">
                CAMP Santo André • SIGECA v2.4
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black font-display tracking-tight text-white">
              Painel de Indicadores e Gestão Social
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl leading-relaxed">
              Acompanhamento integrado de famílias em vulnerabilidade, segurança alimentar e impacto dos programas socioeducativos.
            </p>
          </div>

          <div className="flex items-center gap-2.5 flex-wrap">
            <button
              onClick={handleExportResumoPDF}
              className="px-4 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Balanço em PDF</span>
            </button>
          </div>
        </div>

        {/* Decorative subtle background accents */}
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-radial from-blue-500/10 to-transparent pointer-events-none" />
      </div>

      {/* ALERTA DE ENTREGAS VENCIDAS (Módulo 5 Requisito) */}
      {indicadores.entregasVencidas > 0 && (
        <div className="bg-red-50 border-2 border-red-300 p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start sm:items-center gap-3">
            <div className="p-2.5 bg-red-600 text-white rounded-xl shadow-xs">
              <AlertTriangle className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-red-950">
                Atenção: Existem {indicadores.entregasVencidas} entregas de cestas vencidas ou pendentes de entrega!
              </h3>
              <p className="text-xs text-red-800 mt-0.5">
                Verifique os beneficiários com datas expiradas para regularizar o fornecimento ou reagendar o atendimento.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigateTo('doacoes')}
            className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-bold text-xs rounded-xl transition-colors shrink-0 shadow-2xs"
          >
            Ver Entregas Vencidas &rarr;
          </button>
        </div>
      )}

      {/* TOP 4 KEY METRICS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1: Total Atendidos */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Total de Atendidos</span>
            <div className="p-2 bg-blue-50 text-blue-900 rounded-xl">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-slate-900 font-display">
                {indicadores.totalAtendidos}
              </span>
              <span className="text-xs font-semibold text-emerald-600">
                {indicadores.atendidosAtivos} ativos
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Jovens e famílias cadastradas
            </p>
          </div>
        </div>

        {/* Metric 2: Cestas no Mês */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Cestas Entregues (Mês)</span>
            <div className="p-2 bg-emerald-50 text-emerald-800 rounded-xl">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-emerald-900 font-display">
                {indicadores.totalCestasMesAtual}
              </span>
              <span className="text-xs font-semibold text-slate-500">
                de {indicadores.totalCestasDoadas} no ano
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Agosto de 2026 • Meta atendida
            </p>
          </div>
        </div>

        {/* Metric 3: Alta Prioridade Social */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Prioridade Alta</span>
            <div className="p-2 bg-red-50 text-red-800 rounded-xl">
              <HeartHandshake className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black text-red-900 font-display">
                {indicadores.atendidosPrioridadeAlta}
              </span>
              <span className="text-xs font-bold text-red-700 bg-red-100 px-1.5 py-0.5 rounded">
                Urgência Crítica
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              {indicadores.atendidosPrioridadeModerada} em prioridade moderada
            </p>
          </div>
        </div>

        {/* Metric 4: Renda Média Per Capita */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Renda Média P/Capita</span>
            <div className="p-2 bg-indigo-50 text-indigo-900 rounded-xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-black text-slate-900 font-display">
                R$ {indicadores.rendaMediaPerCapita.toFixed(2)}
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mt-1">
              Média ponderada do público avaliado
            </p>
          </div>
        </div>

      </div>

      {/* CHARTS AND COMPARATIVE PANELS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Histórico Mensal de Doações */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-black text-sm text-slate-900 uppercase tracking-wider">
                Evolução Mensal de Distribuição de Cestas (2026)
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Volume de entregas realizadas mês a mês
              </p>
            </div>
            <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2.5 py-1 rounded-lg">
              Total Ano: {indicadores.totalCestasDoadas} un.
            </span>
          </div>

          {/* Visual Bars Chart */}
          <div className="pt-4 space-y-3">
            <div className="grid grid-cols-8 gap-2 items-end h-44 pb-2 border-b border-slate-200">
              {indicadores.historicoMensal.map((item, idx) => {
                const maxVal = 60;
                const heightPercent = Math.min(100, Math.round((item.total / maxVal) * 100));
                const isCurrentMonth = item.mes === 'Ago';

                return (
                  <div key={idx} className="flex flex-col items-center h-full justify-end group">
                    <span className="text-[10px] font-bold text-slate-700 mb-1 opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-transform">
                      {item.total}
                    </span>
                    <div 
                      style={{ height: `${Math.max(15, heightPercent)}%` }} 
                      className={`w-full max-w-[36px] rounded-t-lg transition-all ${
                        isCurrentMonth 
                          ? 'bg-blue-900 shadow-sm ring-2 ring-blue-400' 
                          : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                      title={`${item.mes}: ${item.total} cestas`}
                    />
                    <span className={`text-[11px] font-semibold mt-2 ${isCurrentMonth ? 'text-blue-900 font-extrabold' : 'text-slate-500'}`}>
                      {item.mes}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Chart 2: Distribuição por Programa & Prioridade */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 flex flex-col justify-between">
          <div>
            <h3 className="font-black text-sm text-slate-900 uppercase tracking-wider">
              Segmentação dos Atendidos
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">
              Por programa institucional e grau de prioridade
            </p>

            {/* Segment: Programa */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Programa Participante:</span>
              </div>
              
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Preparatório</span>
                    <strong className="text-slate-900">{indicadores.atendidosPorPrograma.preparatorio} ({Math.round((indicadores.atendidosPorPrograma.preparatorio / indicadores.totalAtendidos) * 100)}%)</strong>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-purple-600 rounded-full" 
                      style={{ width: `${(indicadores.atendidosPorPrograma.preparatorio / indicadores.totalAtendidos) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-600">Aprendizagem</span>
                    <strong className="text-slate-900">{indicadores.atendidosPorPrograma.aprendizagem} ({Math.round((indicadores.atendidosPorPrograma.aprendizagem / indicadores.totalAtendidos) * 100)}%)</strong>
                  </div>
                  <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full" 
                      style={{ width: `${(indicadores.atendidosPorPrograma.aprendizagem / indicadores.totalAtendidos) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Segment: Prioridade */}
            <div className="mt-5 space-y-2 pt-3 border-t border-slate-100">
              <span className="text-xs font-semibold text-slate-700">Grau de Vulnerabilidade:</span>
              <div className="grid grid-cols-2 gap-2 pt-1 text-xs">
                <div className="p-3 bg-red-50 rounded-xl border border-red-200">
                  <span className="text-[10px] font-bold uppercase text-red-800">Alta Prioridade</span>
                  <p className="text-xl font-black text-red-950 mt-0.5">{indicadores.atendidosPrioridadeAlta}</p>
                </div>
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                  <span className="text-[10px] font-bold uppercase text-amber-800">Moderada</span>
                  <p className="text-xl font-black text-amber-950 mt-0.5">{indicadores.atendidosPrioridadeModerada}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-center">
            <button
              onClick={() => onNavigateTo('atendidos')}
              className="text-xs font-bold text-blue-900 hover:text-blue-700 inline-flex items-center gap-1"
            >
              <span>Gerenciar Base de Atendidos</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

      {/* QUICK ACTION BANNER FOR RECENT ACTIVITIES */}
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="font-black text-sm text-slate-900 uppercase tracking-wider flex items-center gap-2">
            <Clock className="w-4 h-4 text-blue-800" />
            <span>Últimas Entregas e Atendimentos Sociais Realizados</span>
          </h3>
          <button
            onClick={() => onNavigateTo('acompanhamento')}
            className="text-xs font-bold text-blue-900 hover:underline"
          >
            Ver Todas as Abas Sociais &rarr;
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {doacoes.slice(0, 3).map(d => (
            <div key={d.id} className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 truncate max-w-[170px]">{d.atendidoNome}</span>
                <span className="text-[10px] font-mono bg-blue-100 text-blue-900 px-1.5 py-0.5 rounded font-bold">
                  {d.dataDoacao}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 truncate">
                {d.tipoCestaNome} • Turma: {d.atendidoTurma}
              </p>
              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-200">
                <span>Recibo: {d.reciboCodigo}</span>
                <span className="text-emerald-700 font-bold">✓ Entregue</span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
