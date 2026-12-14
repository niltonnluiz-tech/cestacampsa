import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Plus, 
  Search, 
  Filter, 
  FileText, 
  Paperclip, 
  ShieldCheck, 
  Clock, 
  User, 
  Calendar, 
  MapPin, 
  Send, 
  FileCheck2, 
  AlertCircle, 
  Lock,
  ChevronRight,
  ExternalLink,
  Download,
  Sparkles
} from 'lucide-react';
import { AcompanhamentoRegistro, Atendido, TipoAcompanhamento, Usuario, DocumentoSocial } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';

interface AcompanhamentoSocialViewProps {
  acompanhamentos: AcompanhamentoRegistro[];
  atendidos: Atendido[];
  currentUser: Usuario;
  onRefresh: () => void;
  selectedAtendidoId?: string;
}

export const AcompanhamentoSocialView: React.FC<AcompanhamentoSocialViewProps> = ({
  acompanhamentos,
  atendidos,
  currentUser,
  onRefresh,
  selectedAtendidoId
}) => {
  // Tabs: default initial requested tabs 'Eleni', 'Claudete', 'Rayssa', plus 'Todos' and dynamic tabs
  const [activeTab, setActiveTab] = useState<string>('Eleni');
  const [selectedAtendidoFilter, setSelectedAtendidoFilter] = useState<string>(selectedAtendidoId || 'Todos');
  const [tipoFilter, setTipoFilter] = useState<string>('Todos');
  const [searchTerm, setSearchTerm] = useState('');

  // Modal para inclusão de novo acompanhamento
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [modalAtendidoId, setModalAtendidoId] = useState(atendidos[0]?.id || '');
  const [modalTipo, setModalTipo] = useState<TipoAcompanhamento>('Atendimento Presencial');
  const [modalTitulo, setModalTitulo] = useState('');
  const [modalDescricao, setModalDescricao] = useState('');
  const [modalEncaminhamento, setModalEncaminhamento] = useState('');
  const [modalAtualizacaoFamiliar, setModalAtualizacaoFamiliar] = useState('');
  const [modalTags, setModalTags] = useState('Acompanhamento, Cesta Básica');
  
  // Document upload simulação
  const [anexoNome, setAnexoNome] = useState('');
  const [anexoTipo, setAnexoTipo] = useState<'Comprovante Residência' | 'RG / CPF' | 'Laudo Médico' | 'Ficha Socioeconômica' | 'Declaração Escolar' | 'Outro'>('Comprovante Residência');
  const [anexosAdicionados, setAnexosAdicionados] = useState<DocumentoSocial[]>([]);

  // Profissionais com abas (Eleni, Claudete, Rayssa + todos os outros do banco)
  const defaultProfissionais = ['Eleni', 'Claudete', 'Rayssa'];
  const usuariosDoBanco = storageService.getUsuarios();
  const outrosProfissionais = usuariosDoBanco
    .map(u => u.nome.split(' ')[0])
    .filter(name => !defaultProfissionais.includes(name) && name !== 'Visitante' && name !== 'Carlos');
  
  const allTabs = ['Todos', ...defaultProfissionais, ...outrosProfissionais];

  // Filtering records
  const filteredAcompanhamentos = acompanhamentos.filter(a => {
    const matchesTab = 
      activeTab === 'Todos' || 
      a.profissionalResponsavel.toLowerCase().includes(activeTab.toLowerCase()) ||
      a.usuarioNome.toLowerCase().includes(activeTab.toLowerCase());

    const matchesAtendido = 
      selectedAtendidoFilter === 'Todos' || 
      a.atendidoId === selectedAtendidoFilter;

    const matchesTipo = tipoFilter === 'Todos' || a.tipo === tipoFilter;

    const matchesSearch = 
      a.atendidoNome.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.titulo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.descricao.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (a.encaminhamentoPara && a.encaminhamentoPara.toLowerCase().includes(searchTerm.toLowerCase()));

    return matchesTab && matchesAtendido && matchesTipo && matchesSearch;
  });

  const handleAddAnexo = () => {
    if (!anexoNome.trim()) return;
    const doc: DocumentoSocial = {
      id: `doc-${Date.now()}`,
      atendidoId: modalAtendidoId,
      nomeArquivo: anexoNome.trim().endsWith('.pdf') ? anexoNome.trim() : `${anexoNome.trim()}.pdf`,
      tipoDocumento: anexoTipo,
      tamanhoKb: Math.floor(Math.random() * 800 + 200),
      dataUpload: new Date().toISOString().slice(0, 16).replace('T', ' '),
      usuarioUploadNome: currentUser.nome,
      urlSimulada: '#'
    };
    setAnexosAdicionados([...anexosAdicionados, doc]);
    setAnexoNome('');
  };

  const handleSaveAcompanhamento = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalTitulo.trim() || !modalDescricao.trim()) {
      alert('Por favor, preencha o Título e a Descrição do atendimento.');
      return;
    }

    const selectedAtendido = atendidos.find(a => a.id === modalAtendidoId);
    if (!selectedAtendido) return;

    // Determinar aba do profissional (se for Eleni, Claudete ou Rayssa ou o usuário atual)
    const profissionalAba = activeTab !== 'Todos' ? activeTab : currentUser.nome.split(' ')[0];

    storageService.addAcompanhamento({
      atendidoId: selectedAtendido.id,
      atendidoNome: selectedAtendido.nomeCompleto,
      profissionalResponsavel: profissionalAba,
      profissionalCargo: currentUser.cargo,
      tipo: modalTipo,
      titulo: modalTitulo.trim(),
      descricao: modalDescricao.trim(),
      encaminhamentoPara: modalEncaminhamento.trim() || undefined,
      atualizacaoSituacaoFamiliar: modalAtualizacaoFamiliar.trim() || undefined,
      documentosAnexos: anexosAdicionados,
      tags: modalTags.split(',').map(t => t.trim()).filter(Boolean)
    });

    onRefresh();
    setIsAddModalOpen(false);
    // Reset form
    setModalTitulo('');
    setModalDescricao('');
    setModalEncaminhamento('');
    setModalAtualizacaoFamiliar('');
    setAnexosAdicionados([]);
  };

  const handleExportPDF = () => {
    PdfReportService.gerarRelatorioAcompanhamentos(
      filteredAcompanhamentos, 
      currentUser, 
      activeTab !== 'Todos' ? activeTab : undefined
    );
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.acompanhamentos', 'relatorio', `Relatório de Acompanhamentos Sociais exportado em PDF (Aba: ${activeTab}).`);
  };

  const getTipoBadge = (tipo: TipoAcompanhamento) => {
    switch (tipo) {
      case 'Atendimento Presencial':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Atendimento Remoto':
        return 'bg-indigo-100 text-indigo-800 border-indigo-200';
      case 'Encaminhamento':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Atualizacao Familiar':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Visita Domiciliar':
        return 'bg-amber-100 text-amber-800 border-amber-200';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  return (
    <div className="space-y-5">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="w-6 h-6 text-blue-900" />
            <h2 className="text-xl font-black text-slate-900 font-display">
              Módulo 3: Acompanhamento do Atendido (Histórico Social)
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Abas exclusivas por profissional da assistência social, observações, encaminhamentos e anexos de documentos.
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
            onClick={() => setIsAddModalOpen(true)}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-sm shadow-blue-900/20 flex items-center gap-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>+ Novo Registro Social</span>
          </button>
        </div>
      </div>

      {/* REQUISITO IMPORTANTE: ABAS DEDICADAS POR USUÁRIO (ELENI, CLAUDETE, RAYSSA) */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {allTabs.map(tab => {
            const isTabActive = activeTab === tab;
            const count = tab === 'Todos' 
              ? acompanhamentos.length 
              : acompanhamentos.filter(a => a.profissionalResponsavel.toLowerCase().includes(tab.toLowerCase()) || a.usuarioNome.toLowerCase().includes(tab.toLowerCase())).length;

            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isTabActive
                    ? 'bg-blue-900 text-white shadow-sm'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <span>Aba {tab}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isTabActive ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-700'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Filters Bar */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder="Buscar assunto, jovem, encaminhamento..."
            className="w-full pl-9 pr-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-slate-50 focus:bg-white"
          />
        </div>

        {/* Filtrar por Atendido */}
        <div>
          <select
            value={selectedAtendidoFilter}
            onChange={e => setSelectedAtendidoFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white font-medium text-slate-800"
          >
            <option value="Todos">Filtrar por Atendido: Todos</option>
            {atendidos.map(a => (
              <option key={a.id} value={a.id}>{a.nomeCompleto}</option>
            ))}
          </select>
        </div>

        {/* Filtrar por Tipo de Acompanhamento */}
        <div>
          <select
            value={tipoFilter}
            onChange={e => setTipoFilter(e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
          >
            <option value="Todos">Tipo de Registro: Todos</option>
            <option value="Atendimento Presencial">Atendimento Presencial</option>
            <option value="Atendimento Remoto">Atendimento Remoto</option>
            <option value="Encaminhamento">Encaminhamento</option>
            <option value="Atualizacao Familiar">Atualização Familiar</option>
            <option value="Visita Domiciliar">Visita Domiciliar</option>
            <option value="Observacao">Observação Geral</option>
          </select>
        </div>

      </div>

      {/* Regra de Integridade e Imutabilidade Banner */}
      <div className="bg-slate-900 text-slate-200 px-4 py-3 rounded-xl flex items-center justify-between text-xs">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Trilha de Auditoria Social & Imutabilidade Ativa:</strong> Nenhum registro social pode ser excluído definitivamente, garantindo a integridade dos históricos familiares do CAMP Santo André.
          </span>
        </div>
        <span className="text-[10px] bg-slate-800 text-slate-300 px-2 py-0.5 rounded font-mono hidden md:block">
          LGPD Compliance
        </span>
      </div>

      {/* Timeline of Records */}
      {filteredAcompanhamentos.length === 0 ? (
        <div className="bg-white p-12 rounded-2xl border border-slate-200 text-center space-y-3">
          <HeartHandshake className="w-12 h-12 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-700">Nenhum registro de acompanhamento encontrado</h3>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Não há registros cadastrados para os filtros selecionados na Aba {activeTab}. Clique no botão acima para adicionar um novo atendimento.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredAcompanhamentos.map((acomp, idx) => (
            <div 
              key={acomp.id} 
              className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-blue-300 transition-all space-y-3.5 relative overflow-hidden"
            >
              {/* Left Accent Bar */}
              <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-900" />

              {/* Record Header */}
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${getTipoBadge(acomp.tipo)}`}>
                      {acomp.tipo}
                    </span>
                    <span className="text-xs font-bold text-blue-900 bg-blue-50 px-2 py-0.5 rounded-md">
                      Aba {acomp.profissionalResponsavel}
                    </span>
                    <h3 className="font-bold text-slate-900 text-sm">
                      {acomp.titulo}
                    </h3>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1.5 text-xs text-slate-600">
                    <User className="w-3.5 h-3.5 text-blue-700" />
                    <span>Atendido(a): <strong className="text-slate-900">{acomp.atendidoNome}</strong></span>
                  </div>
                </div>

                {/* Date and Author */}
                <div className="text-right text-xs">
                  <div className="flex items-center justify-end gap-1 text-slate-500 font-mono text-[11px]">
                    <Clock className="w-3.5 h-3.5 text-slate-400" />
                    <span>{acomp.dataHora}</span>
                  </div>
                  <p className="text-[11px] text-slate-700 font-medium mt-0.5">
                    Registrado por: <strong>{acomp.usuarioNome}</strong>
                  </p>
                  <p className="text-[10px] text-slate-400">{acomp.profissionalCargo}</p>
                </div>
              </div>

              {/* Description Body */}
              <div className="bg-slate-50/80 p-3.5 rounded-xl border border-slate-200 text-xs text-slate-800 leading-relaxed">
                {acomp.descricao}
              </div>

              {/* Encaminhamento & Situação Familiar Badges */}
              {(acomp.encaminhamentoPara || acomp.atualizacaoSituacaoFamiliar) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-xs">
                  {acomp.encaminhamentoPara && (
                    <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-lg">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1">
                        <Send className="w-3 h-3 text-emerald-700" />
                        Encaminhamento Social
                      </p>
                      <p className="font-semibold text-emerald-950 mt-0.5">
                        {acomp.encaminhamentoPara}
                      </p>
                    </div>
                  )}

                  {acomp.atualizacaoSituacaoFamiliar && (
                    <div className="p-2.5 bg-purple-50 border border-purple-200 rounded-lg">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-purple-800 flex items-center gap-1">
                        <HeartHandshake className="w-3 h-3 text-purple-700" />
                        Atualização da Situação Familiar
                      </p>
                      <p className="text-purple-950 mt-0.5">
                        {acomp.atualizacaoSituacaoFamiliar}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {/* Documentos Anexos */}
              {acomp.documentosAnexos && acomp.documentosAnexos.length > 0 && (
                <div className="pt-2 border-t border-slate-100">
                  <p className="text-[11px] font-bold text-slate-700 mb-1.5 flex items-center gap-1">
                    <Paperclip className="w-3.5 h-3.5 text-blue-700" />
                    Documentos e Comprovantes Anexados ({acomp.documentosAnexos.length}):
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {acomp.documentosAnexos.map(doc => (
                      <div 
                        key={doc.id}
                        className="flex items-center gap-2 px-2.5 py-1.5 bg-white border border-slate-200 rounded-lg text-xs hover:bg-blue-50 transition-colors shadow-2xs"
                      >
                        <FileCheck2 className="w-4 h-4 text-blue-700" />
                        <div>
                          <p className="font-medium text-slate-800 text-[11px]">{doc.nomeArquivo}</p>
                          <p className="text-[10px] text-slate-400">{doc.tipoDocumento} • {doc.tamanhoKb} KB</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tags */}
              {acomp.tags && acomp.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {acomp.tags.map(t => (
                    <span key={t} className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-md font-medium">
                      #{t}
                    </span>
                  ))}
                </div>
              )}

            </div>
          ))}
        </div>
      )}

      {/* MODAL: NOVO REGISTRO SOCIAL & ATENDIMENTO */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
            
            {/* Modal Header */}
            <div className="bg-blue-900 px-6 py-4 text-white flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5 text-blue-200" />
                <div>
                  <h3 className="font-bold text-base font-display">
                    Novo Acompanhamento / Atendimento Social
                  </h3>
                  <p className="text-xs text-blue-200">
                    Registro vinculado à <strong>Aba {activeTab !== 'Todos' ? activeTab : currentUser.nome.split(' ')[0]}</strong>
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setIsAddModalOpen(false)}
                className="p-1 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Modal Form */}
            <form onSubmit={handleSaveAcompanhamento} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
              
              {/* Top Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Selecionar Atendido(a) *</label>
                  <select
                    value={modalAtendidoId}
                    onChange={e => setModalAtendidoId(e.target.value)}
                    required
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden bg-white font-medium text-slate-800"
                  >
                    {atendidos.map(a => (
                      <option key={a.id} value={a.id}>
                        {a.nomeCompleto} ({a.programaParticipante} - {a.turmaSala})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Tipo de Registro Social *</label>
                  <select
                    value={modalTipo}
                    onChange={e => setModalTipo(e.target.value as TipoAcompanhamento)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
                  >
                    <option value="Atendimento Presencial">Atendimento Presencial</option>
                    <option value="Atendimento Remoto">Atendimento Remoto</option>
                    <option value="Encaminhamento">Encaminhamento</option>
                    <option value="Atualizacao Familiar">Atualização Familiar</option>
                    <option value="Visita Domiciliar">Visita Domiciliar</option>
                    <option value="Observacao">Observação</option>
                  </select>
                </div>
              </div>

              {/* Título do Registro */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Título / Assunto do Registro *
                </label>
                <input
                  type="text"
                  required
                  value={modalTitulo}
                  onChange={e => setModalTitulo(e.target.value)}
                  placeholder="Ex: Entrevista de Acolhimento e Parecer sobre Insegurança Alimentar"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                />
              </div>

              {/* Descrição Longa */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Síntese do Atendimento / Observações Detalhadas *
                </label>
                <textarea
                  required
                  rows={4}
                  value={modalDescricao}
                  onChange={e => setModalDescricao(e.target.value)}
                  placeholder="Descreva detalhadamente o teor do atendimento, orientações fornecidas, demandas apresentadas pela família..."
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden leading-relaxed"
                />
              </div>

              {/* Encaminhamentos & Situação Familiar */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Encaminhamento Externo / Institucional
                  </label>
                  <input
                    type="text"
                    value={modalEncaminhamento}
                    onChange={e => setModalEncaminhamento(e.target.value)}
                    placeholder="Ex: CRAS Centro, UBS Capuava, Vaga Jovem Aprendiz"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Atualização da Situação Familiar (se houver)
                  </label>
                  <input
                    type="text"
                    value={modalAtualizacaoFamiliar}
                    onChange={e => setModalAtualizacaoFamiliar(e.target.value)}
                    placeholder="Ex: Mãe conseguiu novo emprego, mudança de endereço"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-hidden"
                  />
                </div>
              </div>

              {/* Anexo de Documentos */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Paperclip className="w-4 h-4 text-blue-700" />
                    Upload / Anexo de Documentos
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {anexosAdicionados.length} anexo(s)
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <input
                    type="text"
                    placeholder="Nome do arquivo (ex: laudo_cras.pdf)"
                    value={anexoNome}
                    onChange={e => setAnexoNome(e.target.value)}
                    className="sm:col-span-2 px-3 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                  />
                  <select
                    value={anexoTipo}
                    onChange={e => setAnexoTipo(e.target.value as any)}
                    className="px-2 py-1.5 bg-white border border-slate-300 rounded-lg text-xs"
                  >
                    <option value="Comprovante Residência">Comprovante Residência</option>
                    <option value="RG / CPF">RG / CPF</option>
                    <option value="Laudo Médico">Laudo Médico</option>
                    <option value="Ficha Socioeconômica">Ficha Socioeconômica</option>
                    <option value="Declaração Escolar">Declaração Escolar</option>
                    <option value="Outro">Outro Documento</option>
                  </select>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={handleAddAnexo}
                    className="px-3 py-1 bg-slate-200 hover:bg-slate-300 text-slate-800 font-semibold rounded-lg text-xs transition-colors flex items-center gap-1"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Anexar Arquivo</span>
                  </button>
                </div>

                {anexosAdicionados.length > 0 && (
                  <div className="space-y-1 pt-1">
                    {anexosAdicionados.map((doc, i) => (
                      <div key={i} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200">
                        <span className="font-medium text-slate-800">{doc.nomeArquivo} ({doc.tipoDocumento})</span>
                        <button
                          type="button"
                          onClick={() => setAnexosAdicionados(anexosAdicionados.filter((_, idx) => idx !== i))}
                          className="text-red-600 hover:underline text-[11px]"
                        >
                          Remover
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Modal Footer */}
              <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
                >
                  <Send className="w-4 h-4" />
                  <span>Gravar Registro Imutável</span>
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
};
