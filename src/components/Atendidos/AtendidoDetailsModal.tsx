import React from 'react';
import { 
  X, 
  User, 
  MapPin, 
  Phone, 
  Mail, 
  BookOpen, 
  HeartHandshake, 
  DollarSign, 
  Calendar, 
  FileText, 
  Package, 
  Clock,
  ShieldAlert,
  Share2,
  Download
} from 'lucide-react';
import { Atendido, Usuario } from '../../types';
import { storageService } from '../../services/storageService';
import { PdfReportService } from '../../services/pdfReportService';

interface AtendidoDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  atendido: Atendido | null;
  currentUser: Usuario;
  onOpenAvaliacao: (atendido: Atendido) => void;
  onOpenAcompanhamento: (atendido: Atendido) => void;
  onOpenDoacao: (atendido: Atendido) => void;
}

export const AtendidoDetailsModal: React.FC<AtendidoDetailsModalProps> = ({
  isOpen,
  onClose,
  atendido,
  currentUser,
  onOpenAvaliacao,
  onOpenAcompanhamento,
  onOpenDoacao
}) => {
  if (!isOpen || !atendido) return null;

  const aval = atendido.avaliacaoSocial;
  const acompanhamentos = storageService.getAcompanhamentosByAtendido(atendido.id);
  const doacoes = storageService.getDoacoes().filter(d => d.atendidoId === atendido.id);

  const handleExportPdf = () => {
    PdfReportService.gerarFichaIndividual(atendido, acompanhamentos, doacoes, currentUser);
    storageService.logAuditoria('Relatórios', 'RELATORIO_PDF', 'atendimento.atendidos', atendido.id, `Ficha Individual em PDF emitida para: ${atendido.nomeCompleto}`);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-4xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-slate-900 px-6 py-5 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={atendido.fotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'} 
              alt={atendido.nomeCompleto}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-blue-400"
              referrerPolicy="no-referrer"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-lg text-white font-display">
                  {atendido.nomeCompleto}
                </h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                  atendido.status === 'Ativo' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-slate-700 text-slate-300'
                }`}>
                  {atendido.status}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                CPF: <span className="font-mono text-slate-200">{atendido.cpf}</span> • Matrícula no CAMP: {atendido.dataCadastro}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExportPdf}
              className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors shadow-xs"
              title="Baixar Ficha Cadastral Oficial"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Gerar PDF</span>
            </button>
            <button 
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Tabs & Sections */}
        <div className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-500 font-medium">Prioridade Social</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                  aval?.prioridade === 'Alta' ? 'bg-red-100 text-red-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  {aval?.prioridade || 'Pendente'}
                </span>
              </div>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-500 font-medium">Renda Per Capita</p>
              <p className="text-sm font-extrabold text-slate-800 mt-1">
                {aval?.rendaPerCapita ? `R$ ${aval.rendaPerCapita.toFixed(2)}` : 'R$ 0,00'}
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-500 font-medium">Cestas Recebidas</p>
              <p className="text-sm font-extrabold text-blue-900 mt-1">
                {atendido.totalDoacoesRecebidas || doacoes.length} cestas
              </p>
            </div>

            <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
              <p className="text-[11px] text-slate-500 font-medium">Próxima Doação</p>
              <p className="text-xs font-bold text-slate-700 mt-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-blue-600" />
                {atendido.proximaDoacaoData || 'Sob demanda'}
              </p>
            </div>
          </div>

          {/* Grid: Pessoais & Educacionais */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Box 1: Pessoais & Contato */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
              <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1.5 border-b border-slate-100 flex items-center gap-1.5">
                <User className="w-4 h-4 text-blue-700" />
                Dados Pessoais e Residenciais
              </h4>
              <p><strong className="text-slate-700">Data de Nasc.:</strong> {atendido.dataNascimento}</p>
              <p><strong className="text-slate-700">Telefone:</strong> {atendido.telefone}</p>
              <p><strong className="text-slate-700">E-mail:</strong> {atendido.email || 'Não informado'}</p>
              <p><strong className="text-slate-700">Endereço:</strong> {atendido.endereco.logradouro}, nº {atendido.endereco.numero} {atendido.endereco.complemento ? `(${atendido.endereco.complemento})` : ''}</p>
              <p><strong className="text-slate-700">Bairro / CEP:</strong> {atendido.endereco.bairro} - CEP: {atendido.endereco.cep}</p>
              <p><strong className="text-slate-700">Município:</strong> {atendido.endereco.cidade} / {atendido.endereco.uf}</p>
            </div>

            {/* Box 2: Educacionais e Indicação */}
            <div className="bg-white p-4 rounded-xl border border-slate-200 space-y-2.5 text-xs">
              <h4 className="font-bold text-slate-800 uppercase tracking-wider text-[11px] pb-1.5 border-b border-slate-100 flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-blue-700" />
                Vínculo Socioeducativo e Indicação
              </h4>
              <p><strong className="text-slate-700">Programa Participante:</strong> <span className="font-semibold text-blue-900">{atendido.programaParticipante}</span></p>
              <p><strong className="text-slate-700">Turma / Sala:</strong> {atendido.turmaSala}</p>
              <p><strong className="text-slate-700">Período:</strong> {atendido.periodo}</p>
              <div className="pt-1 border-t border-slate-100">
                <p className="text-[11px] text-slate-500 font-medium">Colaborador que Indicou:</p>
                <p className="font-bold text-slate-800 text-xs mt-0.5">
                  {atendido.colaboradorIndicouNome}
                </p>
                <p className="text-[11px] text-slate-500">{atendido.colaboradorIndicouCargo || 'Equipe Pedagógica'}</p>
              </div>
            </div>

          </div>

          {/* Box 3: Diagnóstico e Parecer Social */}
          <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-200/60 text-xs space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-bold text-blue-900 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                <HeartHandshake className="w-4 h-4 text-blue-700" />
                Avaliação Social e Motivo da Cesta
              </h4>
              <button
                onClick={() => onOpenAvaliacao(atendido)}
                className="text-xs font-bold text-blue-700 hover:text-blue-900 underline"
              >
                Editar Avaliação &rarr;
              </button>
            </div>

            {aval ? (
              <div className="space-y-2">
                <div>
                  <p className="text-[11px] font-semibold text-slate-600">Motivo Registrado:</p>
                  <p className="text-slate-800 bg-white p-3 rounded-lg border border-slate-200 mt-1 leading-relaxed">
                    {aval.motivoReceberCesta}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 text-[11px] text-slate-600 pt-1">
                  <span>Moradia: <strong>{aval.tipoMoradia}</strong></span>
                  <span>Membros: <strong>{aval.quantidadeMembrosFamilia}</strong></span>
                  <span>Renda Total: <strong>R$ {aval.rendaFamiliarTotal.toFixed(2)}</strong></span>
                  <span>Benefícios: <strong>{aval.beneficiosSociais?.join(', ') || 'Nenhum'}</strong></span>
                </div>
                <p className="text-[10px] text-slate-400 pt-1">
                  Cadastrado por {aval.usuarioCadastroNome} em {aval.dataHora}
                </p>
              </div>
            ) : (
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <p className="text-slate-500 mb-2">Este atendido ainda não possui avaliação socioeconômica preenchida.</p>
                <button
                  onClick={() => onOpenAvaliacao(atendido)}
                  className="px-3 py-1.5 bg-blue-900 text-white font-bold rounded-lg text-xs hover:bg-blue-800 transition-colors"
                >
                  Preencher Avaliação Social Agora
                </button>
              </div>
            )}
          </div>

          {/* Action Hub */}
          <div className="pt-4 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  onClose();
                  onOpenAcompanhamento(atendido);
                }}
                className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <HeartHandshake className="w-4 h-4 text-blue-700" />
                <span>Histórico Social ({acompanhamentos.length})</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenDoacao(atendido);
                }}
                className="px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 rounded-lg text-xs font-bold transition-colors flex items-center gap-1.5"
              >
                <Package className="w-4 h-4 text-emerald-600" />
                <span>Distribuir Cesta</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Fechar
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
