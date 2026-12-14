import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Filter, 
  Calendar, 
  Users, 
  Package, 
  HeartHandshake, 
  CheckCircle2,
  Printer,
  Sparkles,
  Building2,
  FileCheck2,
  AlertCircle
} from 'lucide-react';
import { Atendido, DoacaoCesta, Usuario } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';

interface RelatoriosViewProps {
  atendidos: Atendido[];
  doacoes: DoacaoCesta[];
  currentUser: Usuario;
}

export const RelatoriosView: React.FC<RelatoriosViewProps> = ({
  atendidos,
  doacoes,
  currentUser
}) => {
  const [dataInicio, setDataInicio] = useState('2026-01-01');
  const [dataFim, setDataFim] = useState(new Date().toISOString().slice(0, 10));
  const [programaSelect, setProgramaSelect] = useState<'Todos' | 'Preparatório' | 'Aprendizagem'>('Todos');
  const [prioridadeSelect, setPrioridadeSelect] = useState<'Todas' | 'Alta' | 'Moderada'>('Todas');
  const [atendidoIndividualId, setAtendidoIndividualId] = useState(atendidos[0]?.id || '');
  const [profissionalAbaSelect, setProfissionalAbaSelect] = useState<'Todos' | 'Eleni' | 'Claudete' | 'Rayssa'>('Todos');
  const [reportFeedback, setReportFeedback] = useState<string | null>(null);

  const notifySuccess = (title: string) => {
    setReportFeedback(`Relatório "${title}" gerado com sucesso em PDF! O download foi iniciado automaticamente.`);
    setTimeout(() => setReportFeedback(null), 6000);
  };

  // 1. Relatório Geral de Atendidos
  const handleGerarRelatorioAtendidos = () => {
    let list = atendidos;
    if (programaSelect !== 'Todos') {
      list = list.filter(a => a.programaParticipante === programaSelect);
    }
    if (prioridadeSelect !== 'Todas') {
      list = list.filter(a => a.avaliacaoSocial?.prioridade === prioridadeSelect);
    }

    const filtroDesc = `Período de Referência: ${dataInicio} até ${dataFim} | Programa: ${programaSelect} | Prioridade: ${prioridadeSelect}`;
    PdfReportService.gerarRelatorioAtendidos(list, currentUser, filtroDesc);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.atendidos', 'filtro', `Relatório de Atendidos em PDF emitido (${filtroDesc}).`);
    notifySuccess('Relação Geral de Atendidos e Avaliações');
  };

  // 2. Relatório de Doações de Cestas
  const handleGerarRelatorioDoacoes = () => {
    const list = doacoes.filter(d => d.dataDoacao >= dataInicio && d.dataDoacao <= dataFim);
    PdfReportService.gerarRelatorioDoacoes(list, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'doacoes.distribuicoes', 'periodo', `Relatório de Doações de Cestas emitido no período ${dataInicio} a ${dataFim}.`);
    notifySuccess('Controle de Distribuição de Cestas');
  };

  // 3. Ficha Individual do Atendido
  const handleGerarFichaIndividual = () => {
    const atendido = atendidos.find(a => a.id === atendidoIndividualId);
    if (!atendido) return;

    const acomp = storageService.getAcompanhamentosByAtendido(atendido.id);
    const doac = storageService.getDoacoes().filter(d => d.atendidoId === atendido.id);

    PdfReportService.gerarFichaIndividual(atendido, acomp, doac, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.atendidos', atendido.id, `Dossiê Individual em PDF emitido para ${atendido.nomeCompleto}.`);
    notifySuccess(`Dossiê Individual - ${atendido.nomeCompleto}`);
  };

  // 4. Relatório de Acompanhamentos Sociais
  const handleGerarRelatorioAcompanhamentos = () => {
    let list = storageService.getAcompanhamentos();
    if (profissionalAbaSelect !== 'Todos') {
      list = list.filter(a => a.profissionalResponsavel.toLowerCase().includes(profissionalAbaSelect.toLowerCase()));
    }

    PdfReportService.gerarRelatorioAcompanhamentos(
      list,
      currentUser,
      profissionalAbaSelect !== 'Todos' ? profissionalAbaSelect : undefined
    );
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.acompanhamentos', 'relatorio', `Relatório de Acompanhamentos Sociais emitido (Aba: ${profissionalAbaSelect}).`);
    notifySuccess(`Histórico Social - Aba ${profissionalAbaSelect}`);
  };

  // 5. Relatório Estatístico e Balanço Social
  const handleGerarRelatorioEstatistico = () => {
    const indicadores = storageService.getIndicadores();
    PdfReportService.gerarRelatorioIndicadores(indicadores, atendidos, doacoes, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'estatisticas', 'balanco', 'Balanço Social e Indicadores em PDF emitido.');
    notifySuccess('Balanço Estatístico e Social Geral');
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <FileText className="w-6 h-6 text-blue-900" />
            <h2 className="text-xl font-black text-slate-900 font-display">
              Módulo 6: Emissão de Relatórios Oficiais em PDF
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Geração de relatórios com cabeçalho institucional do CAMP Santo André, filtros temporais e dados socioeconômicos.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] font-bold px-3 py-1 bg-emerald-50 text-emerald-800 border border-emerald-200 rounded-xl flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            jsPDF & AutoTable Ativos
          </span>
        </div>
      </div>

      {/* Success Notification Feedback */}
      {reportFeedback && (
        <div className="p-4 bg-emerald-50 border border-emerald-300 text-emerald-900 rounded-xl text-xs font-bold flex items-center justify-between animate-in fade-in duration-200">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{reportFeedback}</span>
          </div>
          <button 
            onClick={() => setReportFeedback(null)}
            className="text-emerald-700 hover:text-emerald-900 underline text-[11px]"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Global Filter Bar for Date Intervals */}
      <div className="bg-slate-900 text-white p-5 rounded-2xl shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center gap-2">
            <Filter className="w-4 h-4" />
            <span>Parâmetros Globais de Filtragem e Período</span>
          </h3>
          <span className="text-[11px] text-slate-400">
            Aplicável aos relatórios de período
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Data Inicial</label>
            <input
              type="date"
              value={dataInicio}
              onChange={e => setDataInicio(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Data Final</label>
            <input
              type="date"
              value={dataFim}
              onChange={e => setDataFim(e.target.value)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white outline-hidden focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Programa Participante</label>
            <select
              value={programaSelect}
              onChange={e => setProgramaSelect(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              <option value="Todos">Todos os Programas</option>
              <option value="Preparatório">Preparatório</option>
              <option value="Aprendizagem">Aprendizagem</option>
            </select>
          </div>

          <div>
            <label className="block text-slate-300 mb-1 font-semibold">Prioridade Social</label>
            <select
              value={prioridadeSelect}
              onChange={e => setPrioridadeSelect(e.target.value as any)}
              className="w-full px-3 py-2 bg-slate-800 border border-slate-700 rounded-xl text-white outline-hidden focus:ring-2 focus:ring-blue-500"
            >
              <option value="Todas">Todas as Prioridades</option>
              <option value="Alta">Alta Prioridade</option>
              <option value="Moderada">Moderada Prioridade</option>
            </select>
          </div>
        </div>
      </div>

      {/* REPORTS CATALOG CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        {/* REPORT 1: Atendidos por Período e Programa */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-blue-900">
              <div className="p-2.5 bg-blue-50 rounded-xl">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                1. Relação de Atendidos por Programa e Prioridade
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Exporta listagem tabular contendo Nome Completo, CPF, Programa (Preparatório/Aprendizagem), Turma, Colaborador que indicou, Prioridade Social e Renda Per Capita calculada.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Formato: PDF Oficial Paisagem</span>
            <button
              onClick={handleGerarRelatorioAtendidos}
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Gerar Relatório</span>
            </button>
          </div>
        </div>

        {/* REPORT 2: Doações de Cestas por Período */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-emerald-800">
              <div className="p-2.5 bg-emerald-50 rounded-xl">
                <Package className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                2. Relatório de Doações e Distribuição de Cestas
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Extrato consolidado de distribuição por período, incluindo código do recibo, beneficiário, turma, tipo de cesta entregue e assinatura do responsável.
            </p>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Filtrado por: {dataInicio} a {dataFim}</span>
            <button
              onClick={handleGerarRelatorioDoacoes}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Gerar Relatório</span>
            </button>
          </div>
        </div>

        {/* REPORT 3: Ficha Individual / Dossiê */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-indigo-900">
              <div className="p-2.5 bg-indigo-50 rounded-xl">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                3. Dossiê Individual do Atendido (Ficha Completa)
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Documento individual 360° para prontuário físico e prestação de contas. Contém histórico de doações, composição familiar e parecer socioassistencial.
            </p>
            
            <div className="pt-1">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Selecione o Atendido:</label>
              <select
                value={atendidoIndividualId}
                onChange={e => setAtendidoIndividualId(e.target.value)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 bg-white"
              >
                {atendidos.map(a => (
                  <option key={a.id} value={a.id}>
                    {a.nomeCompleto} (CPF: {a.cpf})
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Prontuário com Histórico</span>
            <button
              onClick={handleGerarFichaIndividual}
              className="px-4 py-2 bg-indigo-900 hover:bg-indigo-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Exportar Dossiê</span>
            </button>
          </div>
        </div>

        {/* REPORT 4: Acompanhamentos Sociais por Profissional */}
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col justify-between space-y-4 hover:border-blue-300 transition-all">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5 text-purple-900">
              <div className="p-2.5 bg-purple-50 rounded-xl">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-sm">
                4. Relatório de Acompanhamentos Sociais (Abas de Atendimento)
              </h3>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Registros imutáveis de atendimentos presenciais, remotos, encaminhamentos ao CRAS/CREAS e evolução da situação familiar por profissional.
            </p>

            <div className="pt-1">
              <label className="block text-[11px] font-bold text-slate-700 mb-1">Filtrar por Aba Profissional:</label>
              <select
                value={profissionalAbaSelect}
                onChange={e => setProfissionalAbaSelect(e.target.value as any)}
                className="w-full px-3 py-1.5 border border-slate-300 rounded-lg text-xs font-medium text-slate-800 bg-white"
              >
                <option value="Todos">Todas as Abas</option>
                <option value="Eleni">Aba Eleni (Assistente Social)</option>
                <option value="Claudete">Aba Claudete (Técnica Social)</option>
                <option value="Rayssa">Aba Rayssa (Psicóloga Social)</option>
              </select>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-between">
            <span className="text-[11px] text-slate-400">Trilha de Auditoria Social</span>
            <button
              onClick={handleGerarRelatorioAcompanhamentos}
              className="px-4 py-2 bg-purple-900 hover:bg-purple-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
            >
              <Download className="w-4 h-4" />
              <span>Gerar Relatório</span>
            </button>
          </div>
        </div>

        {/* REPORT 5: Balanço Gerencial e Estatístico */}
        <div className="md:col-span-2 bg-gradient-to-r from-blue-900 to-slate-900 p-6 rounded-2xl text-white shadow-xs flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-300" />
              <h3 className="font-bold text-sm text-white font-display">
                5. Balanço Social Consolidado e Indicadores para Diretoria
              </h3>
            </div>
            <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
              Relatório executivo completo sintetizando a volumetria anual de cestas, distribuição por turnos e salas, perfil de vulnerabilidade socioeconômica e taxa de assiduidade nos cursos.
            </p>
          </div>

          <button
            onClick={handleGerarRelatorioEstatistico}
            className="px-5 py-2.5 bg-white hover:bg-blue-50 text-blue-950 font-bold rounded-xl text-xs transition-all shadow-md shrink-0 flex items-center gap-2"
          >
            <Download className="w-4 h-4 text-blue-900" />
            <span>Emitir Balanço Social</span>
          </button>
        </div>

      </div>

    </div>
  );
};
