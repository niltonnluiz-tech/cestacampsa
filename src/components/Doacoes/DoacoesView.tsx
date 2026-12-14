import React, { useState } from 'react';
import { 
  Package, 
  Plus, 
  Search, 
  Filter, 
  CalendarDays, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  User, 
  ArrowRight,
  Download,
  Calendar,
  Sparkles,
  X,
  Save,
  CheckCheck
} from 'lucide-react';
import { Atendido, DoacaoCesta, StatusDoacao, TipoCesta, Usuario } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';
import { CalendarioDoacoes } from './CalendarioDoacoes';

interface DoacoesViewProps {
  doacoes: DoacaoCesta[];
  atendidos: Atendido[];
  currentUser: Usuario;
  onRefresh: () => void;
}

export const DoacoesView: React.FC<DoacoesViewProps> = ({
  doacoes,
  atendidos,
  currentUser,
  onRefresh
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'lista' | 'calendario'>('lista');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [mesFilter, setMesFilter] = useState<string>('Todos');

  // Modal para Nova Distribuição de Cesta
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalAtendidoId, setModalAtendidoId] = useState(atendidos[0]?.id || '');
  const [modalDataDoacao, setModalDataDoacao] = useState(new Date().toISOString().slice(0, 10));
  const [modalTipoCesta, setModalTipoCesta] = useState('Cesta Básica Padrão CAMP');
  const [modalQuantidade, setModalQuantidade] = useState(1);
  const [modalStatus, setModalStatus] = useState<StatusDoacao>('Entregue');
  const [modalResponsavel, setModalResponsavel] = useState('Almoxarifado CAMP');
  const [modalObservacoes, setModalObservacoes] = useState('Entrega regular mensal autorizada pelo Serviço Social.');

  const tiposCestas = storageService.getTiposCestas();

  // Filtragem
  const filteredDoacoes = doacoes.filter(d => {
    const matchesSearch = 
      d.atendidoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.reciboCodigo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.atendidoTurma.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.tipoCestaNome.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'Todos' || d.status === statusFilter;
    const matchesMes = mesFilter === 'Todos' || d.dataDoacao.startsWith(mesFilter);

    return matchesSearch && matchesStatus && matchesMes;
  });

  const handleExportPDF = () => {
    PdfReportService.gerarRelatorioDoacoes(filteredDoacoes, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'doacoes.distribuicoes', 'relatorio', 'Relatório de Distribuição de Cestas em PDF exportado.');
  };

  const handleConfirmarEntrega = (doacao: DoacaoCesta) => {
    storageService.saveDoacao({
      ...doacao,
      status: 'Entregue',
      dataDoacao: new Date().toISOString().slice(0, 10),
      responsavelEntrega: currentUser.nome
    });
    onRefresh();
  };

  const handleOpenNovaDoacao = (datePreset?: string) => {
    if (datePreset) {
      setModalDataDoacao(datePreset);
    }
    setIsModalOpen(true);
  };

  const handleSaveDoacao = (e: React.FormEvent) => {
    e.preventDefault();
    const selectedAtendido = atendidos.find(a => a.id === modalAtendidoId);
    if (!selectedAtendido) return;

    const tipoObj = tiposCestas.find(t => t.nome === modalTipoCesta);

    const now = new Date();
    const reciboCod = `REC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 9000 + 1000))}`;

    const nova: DoacaoCesta = {
      id: `doac-${Date.now()}`,
      atendidoId: selectedAtendido.id,
      atendidoNome: selectedAtendido.nomeCompleto,
      atendidoTurma: selectedAtendido.turmaSala,
      atendidoPrograma: selectedAtendido.programaParticipante,
      dataDoacao: modalDataDoacao,
      quantidade: modalQuantidade,
      tipoCestaId: tipoObj?.id || 'cesta-padrao',
      tipoCestaNome: modalTipoCesta,
      status: modalStatus,
      reciboCodigo: reciboCod,
      observacoes: modalObservacoes,
      responsavelEntrega: modalResponsavel,
      dataHoraRegistro: new Date().toISOString().slice(0, 19).replace('T', ' '),
      prioridadeMomento: selectedAtendido.avaliacaoSocial?.prioridade || 'Moderada'
    };

    storageService.saveDoacao(nova);
    onRefresh();
    setIsModalOpen(false);
  };

  // Contadores
  const totalEntregues = doacoes.filter(d => d.status === 'Entregue').length;
  const totalAgendadas = doacoes.filter(d => d.status === 'Agendada').length;
  const totalAtrasadas = doacoes.filter(d => d.status === 'Atrasada').length;

  return (
    <div className="space-y-5">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Package className="w-6 h-6 text-blue-900" />
            <h2 className="text-xl font-black text-slate-900 font-display">
              Módulo 4: Controle de Doações e Distribuição de Cestas
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Gestão de datas de entrega, calendário interativo, recibos e controle de entregas pendentes ou vencidas.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-200"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Relatório em PDF</span>
          </button>

          <button
            onClick={() => handleOpenNovaDoacao()}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-900/20 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Nova Distribuição</span>
          </button>
        </div>
      </div>

      {/* Quick Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Entregas Realizadas</p>
            <p className="text-2xl font-black text-emerald-800 font-display mt-0.5">{totalEntregues}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Com comprovante emitido</p>
          </div>
          <div className="p-3 bg-emerald-50 rounded-xl text-emerald-700">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Próximas Agendadas</p>
            <p className="text-2xl font-black text-amber-800 font-display mt-0.5">{totalAgendadas}</p>
            <p className="text-[11px] text-slate-500 mt-0.5">Programadas no calendário</p>
          </div>
          <div className="p-3 bg-amber-50 rounded-xl text-amber-700">
            <Clock className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between">
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wider">Entregas Vencidas / Alerta</p>
            <p className="text-2xl font-black text-red-800 font-display mt-0.5">{totalAtrasadas}</p>
            <p className="text-[11px] text-red-700 mt-0.5 font-medium">Necessitam de regularização</p>
          </div>
          <div className="p-3 bg-red-50 rounded-xl text-red-700">
            <AlertTriangle className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Sub-Tabs: Lista vs Calendário */}
      <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setActiveSubTab('lista')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'lista'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>Listagem Geral de Doações</span>
          </button>
          
          <button
            onClick={() => setActiveSubTab('calendario')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              activeSubTab === 'calendario'
                ? 'bg-blue-900 text-white shadow-xs'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <CalendarDays className="w-4 h-4" />
            <span>Calendário Interativo (Mensal/Semanal/Diário)</span>
          </button>
        </div>
      </div>

      {/* CONTENT BASED ON SUB-TAB */}
      {activeSubTab === 'calendario' ? (
        <CalendarioDoacoes 
          doacoes={doacoes} 
          onOpenNovaDoacao={handleOpenNovaDoacao}
        />
      ) : (
        <div className="space-y-4">
          
          {/* Filters Bar */}
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="sm:col-span-2 relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchTerm}
                onChange={e => setSearchTerm(e.target.value)}
                placeholder="Buscar por Jovem, Código do Recibo, Turma..."
                className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden bg-slate-50 focus:bg-white"
              />
            </div>

            <div>
              <select
                value={statusFilter}
                onChange={e => setStatusFilter(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
              >
                <option value="Todos">Status: Todos</option>
                <option value="Entregue">Entregue (Realizada)</option>
                <option value="Agendada">Agendada (Próxima)</option>
                <option value="Atrasada">Atrasada (Vencida)</option>
              </select>
            </div>

            <div>
              <select
                value={mesFilter}
                onChange={e => setMesFilter(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
              >
                <option value="Todos">Mês: Todos</option>
                <option value="2026-08">Agosto 2026</option>
                <option value="2026-07">Julho 2026</option>
                <option value="2026-06">Junho 2026</option>
              </select>
            </div>
          </div>

          {/* Table */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                  <tr>
                    <th className="px-4 py-3">Código Recibo</th>
                    <th className="px-4 py-3">Atendido(a) Beneficiário</th>
                    <th className="px-4 py-3">Tipo de Cesta</th>
                    <th className="px-4 py-3">Data de Entrega</th>
                    <th className="px-4 py-3">Responsável Entrega</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Ações</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredDoacoes.map(d => (
                    <tr key={d.id} className="hover:bg-blue-50/30 transition-colors">
                      <td className="px-4 py-3.5 font-mono font-bold text-blue-900">
                        {d.reciboCodigo}
                      </td>
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-slate-900">{d.atendidoNome}</div>
                        <p className="text-[11px] text-slate-500">Turma: {d.atendidoTurma}</p>
                      </td>
                      <td className="px-4 py-3.5">
                        <span className="font-medium text-slate-800">{d.tipoCestaNome}</span>
                        <p className="text-[10px] text-slate-400">Qtd: {d.quantidade} un.</p>
                      </td>
                      <td className="px-4 py-3.5 font-semibold text-slate-800">
                        {d.dataDoacao}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600">
                        {d.responsavelEntrega}
                      </td>
                      <td className="px-4 py-3.5">
                        <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full ${
                          d.status === 'Entregue' ? 'bg-emerald-100 text-emerald-800' :
                          d.status === 'Atrasada' ? 'bg-red-100 text-red-800 font-bold animate-pulse' : 'bg-amber-100 text-amber-800'
                        }`}>
                          {d.status === 'Entregue' ? '✓ Entregue' : d.status === 'Atrasada' ? '⚠️ Vencida' : '⏳ Agendada'}
                        </span>
                      </td>
                      <td className="px-4 py-3.5 text-right">
                        {d.status !== 'Entregue' && (
                          <button
                            onClick={() => handleConfirmarEntrega(d)}
                            className="px-2.5 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-bold text-[11px] transition-colors shadow-2xs"
                            title="Confirmar Entrega da Cesta"
                          >
                            Confirmar Entrega
                          </button>
                        )}
                        {d.status === 'Entregue' && (
                          <span className="text-[11px] text-slate-400 font-mono">
                            Registrado
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* MODAL: NOVA DISTRIBUIÇÃO */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            <div className="bg-blue-900 px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Package className="w-5 h-5 text-blue-200" />
                <div>
                  <h3 className="font-bold text-base font-display">
                    Registrar Doação de Cesta de Alimentos
                  </h3>
                  <p className="text-xs text-blue-200">
                    CAMP Santo André • Módulo 4
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800 transition-colors"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveDoacao} className="p-6 space-y-4 text-xs">
              
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Atendido(a) Beneficiário(a) *</label>
                <select
                  value={modalAtendidoId}
                  onChange={e => setModalAtendidoId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden bg-white font-medium text-slate-800"
                >
                  {atendidos.map(a => (
                    <option key={a.id} value={a.id}>
                      {a.nomeCompleto} — CPF: {a.cpf} ({a.turmaSala})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Data da Doação / Entrega *</label>
                  <input
                    type="date"
                    required
                    value={modalDataDoacao}
                    onChange={e => setModalDataDoacao(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tipo de Cesta *</label>
                  <select
                    value={modalTipoCesta}
                    onChange={e => setModalTipoCesta(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
                  >
                    {tiposCestas.map(t => (
                      <option key={t.id} value={t.nome}>{t.nome}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Status Inicial *</label>
                  <select
                    value={modalStatus}
                    onChange={e => setModalStatus(e.target.value as StatusDoacao)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
                  >
                    <option value="Entregue">Entregue (Hoje)</option>
                    <option value="Agendada">Agendada (Futura)</option>
                    <option value="Atrasada">Atrasada / Pendente</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Quantidade de Cestas</label>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={modalQuantidade}
                    onChange={e => setModalQuantidade(parseInt(e.target.value) || 1)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Responsável pela Entrega</label>
                  <input
                    type="text"
                    value={modalResponsavel}
                    onChange={e => setModalResponsavel(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Observações da Entrega</label>
                <textarea
                  rows={2}
                  value={modalObservacoes}
                  onChange={e => setModalObservacoes(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <Save className="w-4 h-4" />
                  <span>Salvar Doação</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
