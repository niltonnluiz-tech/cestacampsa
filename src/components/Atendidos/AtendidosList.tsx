import React, { useState } from 'react';
import { 
  Users, 
  Search, 
  Filter, 
  Plus, 
  FileText, 
  Eye, 
  HeartHandshake, 
  Package, 
  Edit3, 
  Trash2, 
  AlertCircle, 
  CheckCircle2, 
  DollarSign, 
  LayoutGrid, 
  List,
  Phone,
  BookOpen,
  Calendar,
  Sparkles,
  Download
} from 'lucide-react';
import { Atendido, PrioridadeSocial, Usuario } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';

interface AtendidosListProps {
  atendidos: Atendido[];
  onRefresh: () => void;
  currentUser: Usuario;
  onOpenNovoAtendido: () => void;
  onOpenEditAtendido: (atendido: Atendido) => void;
  onOpenAvaliacao: (atendido: Atendido) => void;
  onOpenAcompanhamento: (atendido: Atendido) => void;
  onOpenDoacao: (atendido: Atendido) => void;
  onOpenDetails: (atendido: Atendido) => void;
}

export const AtendidosList: React.FC<AtendidosListProps> = ({
  atendidos,
  onRefresh,
  currentUser,
  onOpenNovoAtendido,
  onOpenEditAtendido,
  onOpenAvaliacao,
  onOpenAcompanhamento,
  onOpenDoacao,
  onOpenDetails
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [programaFilter, setProgramaFilter] = useState<string>('Todos');
  const [prioridadeFilter, setPrioridadeFilter] = useState<string>('Todas');
  const [statusFilter, setStatusFilter] = useState<string>('Todos');
  const [viewMode, setViewMode] = useState<'table' | 'grid'>('table');

  // Filter logic
  const filteredAtendidos = atendidos.filter(a => {
    const matchesSearch = 
      a.nomeCompleto.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.cpf.includes(searchTerm) ||
      a.turmaSala.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.endereco.bairro.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.colaboradorIndicouNome.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesPrograma = programaFilter === 'Todos' || a.programaParticipante === programaFilter;
    const matchesPrioridade = 
      prioridadeFilter === 'Todas' || 
      (a.avaliacaoSocial && a.avaliacaoSocial.prioridade === prioridadeFilter);
    const matchesStatus = statusFilter === 'Todos' || a.status === statusFilter;

    return matchesSearch && matchesPrograma && matchesPrioridade && matchesStatus;
  });

  const handleExportPDF = () => {
    const desc = `Filtro: Programa (${programaFilter}), Prioridade (${prioridadeFilter}), Busca ("${searchTerm || 'Geral'}")`;
    PdfReportService.gerarRelatorioAtendidos(filteredAtendidos, currentUser, desc);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.atendidos', 'lista', `Relatório geral de atendidos exportado em PDF com ${filteredAtendidos.length} registros.`);
  };

  const handleInativar = (atendido: Atendido) => {
    if (window.confirm(`Deseja alterar o status do atendido ${atendido.nomeCompleto} para Desligado? O histórico de registros sociais será preservado integralmente.`)) {
      storageService.deleteAtendido(atendido.id);
      onRefresh();
    }
  };

  const canEdit = currentUser.perfil === 'Administrador' || currentUser.perfil === 'Assistente Social';

  return (
    <div className="space-y-5">
      
      {/* Top Banner & Action Controls */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black text-slate-900 font-display flex items-center gap-2.5">
            <Users className="w-6 h-6 text-blue-800" />
            <span>Módulo 1 & 2: Cadastro de Atendidos e Avaliação Social</span>
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Controle de dados pessoais, turmas, colaborador que indicou, parecer socioeconômico e prioridade.
          </p>
        </div>

        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            onClick={handleExportPDF}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-colors flex items-center gap-1.5 border border-slate-200"
            title="Exportar listagem formatada para impressão"
          >
            <Download className="w-4 h-4 text-slate-600" />
            <span>Exportar PDF</span>
          </button>

          {canEdit && (
            <button
              onClick={onOpenNovoAtendido}
              className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-900/20 flex items-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>+ Novo Atendido</span>
            </button>
          )}
        </div>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          
          {/* Search Input */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Buscar por Nome, CPF, Turma, Bairro..."
              className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-slate-50 focus:bg-white"
            />
          </div>

          {/* Programa Filter */}
          <div>
            <select
              value={programaFilter}
              onChange={e => setProgramaFilter(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
            >
              <option value="Todos">Programa: Todos</option>
              <option value="Preparatório">Preparatório</option>
              <option value="Aprendizagem">Aprendizagem</option>
            </select>
          </div>

          {/* Prioridade Filter */}
          <div>
            <select
              value={prioridadeFilter}
              onChange={e => setPrioridadeFilter(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
            >
              <option value="Todas">Prioridade: Todas</option>
              <option value="Alta">Alta Prioridade</option>
              <option value="Moderada">Moderada Prioridade</option>
            </select>
          </div>

          {/* Status & View Mode */}
          <div className="flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
            >
              <option value="Todos">Status: Todos</option>
              <option value="Ativo">Ativo</option>
              <option value="Desligado">Desligado</option>
            </select>

            <div className="flex items-center rounded-xl border border-slate-300 p-0.5 bg-slate-50">
              <button
                onClick={() => setViewMode('table')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'table' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="Visualização em Tabela"
              >
                <List className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-white text-blue-900 shadow-xs' : 'text-slate-400 hover:text-slate-700'}`}
                title="Visualização em Grade"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Counter tag */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-1 border-t border-slate-100">
          <span>Exibindo <strong>{filteredAtendidos.length}</strong> de {atendidos.length} atendidos cadastrados</span>
          {(searchTerm || programaFilter !== 'Todos' || prioridadeFilter !== 'Todas' || statusFilter !== 'Todos') && (
            <button
              onClick={() => {
                setSearchTerm('');
                setProgramaFilter('Todos');
                setPrioridadeFilter('Todas');
                setStatusFilter('Todos');
              }}
              className="text-blue-700 hover:underline font-medium"
            >
              Limpar Filtros
            </button>
          )}
        </div>
      </div>

      {/* List Content */}
      {filteredAtendidos.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <Users className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">Nenhum atendido encontrado</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Não encontramos registros correspondentes aos filtros selecionados. Tente ajustar os termos da busca ou cadastre um novo jovem.
          </p>
        </div>
      ) : viewMode === 'table' ? (
        /* TABLE VIEW */
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 py-3">Atendido / CPF</th>
                  <th className="px-4 py-3">Programa / Turma</th>
                  <th className="px-4 py-3">Indicação</th>
                  <th className="px-4 py-3">Prioridade Social</th>
                  <th className="px-4 py-3">Renda P/C (R$)</th>
                  <th className="px-4 py-3">Doações</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredAtendidos.map(a => {
                  const aval = a.avaliacaoSocial;
                  return (
                    <tr key={a.id} className="hover:bg-blue-50/40 transition-colors group">
                      
                      {/* Nome & CPF */}
                      <td className="px-4 py-3.5">
                        <div className="flex items-center gap-3">
                          <img
                            src={a.fotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'}
                            alt={a.nomeCompleto}
                            className="w-9 h-9 rounded-lg object-cover ring-1 ring-slate-200 shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <button
                              onClick={() => onOpenDetails(a)}
                              className="font-bold text-slate-900 hover:text-blue-700 transition-colors text-left"
                            >
                              {a.nomeCompleto}
                            </button>
                            <p className="text-[11px] text-slate-500 font-mono">
                              CPF: {a.cpf}
                            </p>
                          </div>
                        </div>
                      </td>

                      {/* Programa / Turma */}
                      <td className="px-4 py-3.5">
                        <div className="space-y-0.5">
                          <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md ${
                            a.programaParticipante === 'Preparatório'
                              ? 'bg-purple-100 text-purple-800'
                              : 'bg-blue-100 text-blue-800'
                          }`}>
                            {a.programaParticipante}
                          </span>
                          <p className="text-[11px] text-slate-700 font-medium truncate max-w-[170px]" title={a.turmaSala}>
                            {a.turmaSala}
                          </p>
                          <p className="text-[10px] text-slate-400">Turno: {a.periodo}</p>
                        </div>
                      </td>

                      {/* Indicação Colaborador */}
                      <td className="px-4 py-3.5">
                        <div className="text-xs">
                          <p className="font-semibold text-slate-800 truncate max-w-[150px]" title={a.colaboradorIndicouNome}>
                            {a.colaboradorIndicouNome}
                          </p>
                          <p className="text-[10px] text-slate-400 truncate max-w-[150px]">
                            {a.colaboradorIndicouCargo || 'Colaborador'}
                          </p>
                        </div>
                      </td>

                      {/* Prioridade Social */}
                      <td className="px-4 py-3.5">
                        {aval ? (
                          <span className={`inline-flex items-center gap-1 text-[11px] font-bold px-2.5 py-1 rounded-md ${
                            aval.prioridade === 'Alta' 
                              ? 'bg-red-100 text-red-800 border border-red-200' 
                              : 'bg-amber-100 text-amber-800 border border-amber-200'
                          }`}>
                            {aval.prioridade === 'Alta' ? '⚠️ Alta' : '● Moderada'}
                          </span>
                        ) : (
                          <button
                            onClick={() => onOpenAvaliacao(a)}
                            className="text-[10px] font-semibold text-blue-700 hover:underline bg-blue-50 px-2 py-0.5 rounded border border-blue-200"
                          >
                            + Avaliar
                          </button>
                        )}
                      </td>

                      {/* Renda Per Capita */}
                      <td className="px-4 py-3.5">
                        <div className="font-mono font-bold text-slate-800">
                          {aval?.rendaPerCapita ? `R$ ${aval.rendaPerCapita.toFixed(2)}` : 'R$ 0,00'}
                        </div>
                        <p className="text-[10px] text-slate-400">
                          {aval?.quantidadeMembrosFamilia ? `${aval.quantidadeMembrosFamilia} membros` : '1 pessoa'}
                        </p>
                      </td>

                      {/* Doações */}
                      <td className="px-4 py-3.5">
                        <div className="font-bold text-blue-900">
                          {a.totalDoacoesRecebidas || 0} cestas
                        </div>
                        <p className="text-[10px] text-slate-400">
                          {a.ultimaDoacaoData ? `Última: ${a.ultimaDoacaoData}` : 'Nenhuma'}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3.5">
                        <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          a.status === 'Ativo' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                        }`}>
                          {a.status}
                        </span>
                      </td>

                      {/* Action buttons */}
                      <td className="px-4 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-1">
                          
                          {/* Ficha 360 */}
                          <button
                            onClick={() => onOpenDetails(a)}
                            className="p-1.5 text-slate-500 hover:text-blue-900 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Ver Dossiê Completo"
                          >
                            <Eye className="w-4 h-4" />
                          </button>

                          {/* Avaliação Social */}
                          <button
                            onClick={() => onOpenAvaliacao(a)}
                            className="p-1.5 text-slate-500 hover:text-amber-700 hover:bg-amber-50 rounded-lg transition-colors"
                            title="Avaliação Socioeconômica (Módulo 2)"
                          >
                            <HeartHandshake className="w-4 h-4" />
                          </button>

                          {/* Doação */}
                          <button
                            onClick={() => onOpenDoacao(a)}
                            className="p-1.5 text-slate-500 hover:text-emerald-700 hover:bg-emerald-50 rounded-lg transition-colors"
                            title="Registrar Entrega de Cesta (Módulo 4)"
                          >
                            <Package className="w-4 h-4" />
                          </button>

                          {/* Editar */}
                          {canEdit && (
                            <button
                              onClick={() => onOpenEditAtendido(a)}
                              className="p-1.5 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
                              title="Editar Dados Cadastrais"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                          )}

                          {/* Inativar */}
                          {canEdit && a.status === 'Ativo' && (
                            <button
                              onClick={() => handleInativar(a)}
                              className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                              title="Desligar Atendido"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>

                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        /* GRID CARDS VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredAtendidos.map(a => {
            const aval = a.avaliacaoSocial;
            return (
              <div key={a.id} className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={a.fotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'}
                        alt={a.nomeCompleto}
                        className="w-12 h-12 rounded-xl object-cover ring-1 ring-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 
                          onClick={() => onOpenDetails(a)}
                          className="font-bold text-slate-900 hover:text-blue-800 cursor-pointer text-sm font-display leading-snug"
                        >
                          {a.nomeCompleto}
                        </h4>
                        <p className="text-xs text-slate-500 font-mono">{a.cpf}</p>
                      </div>
                    </div>

                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      a.status === 'Ativo' ? 'bg-emerald-100 text-emerald-800' : 'bg-slate-100 text-slate-600'
                    }`}>
                      {a.status}
                    </span>
                  </div>

                  {/* Badges and Details */}
                  <div className="mt-3.5 space-y-2 text-xs">
                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-[11px] text-slate-500">Programa / Turma:</span>
                      <span className="font-semibold text-slate-800 truncate max-w-[180px]">
                        {a.programaParticipante} • {a.periodo}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-slate-600">
                      <span className="text-[11px] text-slate-500">Indicação:</span>
                      <span className="font-medium text-slate-800 truncate max-w-[180px]">
                        {a.colaboradorIndicouNome}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <span className="text-[11px] text-slate-500">Prioridade Social:</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        aval?.prioridade === 'Alta' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {aval?.prioridade || 'Não avaliado'}
                      </span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-500">Renda Per Capita:</span>
                      <span className="font-mono font-bold text-slate-900">
                        {aval?.rendaPerCapita ? `R$ ${aval.rendaPerCapita.toFixed(2)}` : 'R$ 0,00'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Actions */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onOpenDetails(a)}
                    className="px-3 py-1.5 text-xs font-semibold text-slate-700 hover:text-blue-900 bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors flex items-center gap-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Dossiê</span>
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onOpenAvaliacao(a)}
                      className="px-2.5 py-1.5 text-xs font-bold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors"
                      title="Avaliação Social"
                    >
                      Avaliação
                    </button>
                    <button
                      onClick={() => onOpenDoacao(a)}
                      className="px-2.5 py-1.5 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg transition-colors flex items-center gap-1"
                    >
                      <Package className="w-3.5 h-3.5" />
                      <span>Cesta</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
