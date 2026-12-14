export type PrioridadeSocial = 'Moderada' | 'Alta';

export type ProgramaParticipante = 'Preparatório' | 'Aprendizagem' | string;

export type PeriodoCurso = 'Manhã' | 'Tarde' | 'Integral';

export type StatusAtendido = 'Ativo' | 'Em Análise' | 'Desligado' | 'Suspenso';

export type PerfilAcesso = 'Administrador' | 'Assistente Social' | 'Coordenação' | 'Somente Leitura';

export type TipoAcompanhamento = 
  | 'Observacao' 
  | 'Atendimento Presencial' 
  | 'Atendimento Remoto'
  | 'Encaminhamento' 
  | 'Atualizacao Familiar' 
  | 'Visita Domiciliar';

export type StatusDoacao = 'Entregue' | 'Pendente' | 'Agendada' | 'Atrasada' | 'Cancelada';

export interface Endereco {
  logradouro: string;
  numero: string;
  complemento?: string;
  bairro: string;
  cidade: string;
  uf: string;
  cep: string;
}

export interface MembroFamiliar {
  id: string;
  nome: string;
  parentesco: string;
  idade: number;
  ocupacao: string;
  renda: number;
}

export interface DocumentoSocial {
  id: string;
  atendidoId: string;
  nomeArquivo: string;
  tipoDocumento: 'Comprovante Residência' | 'RG / CPF' | 'Laudo Médico' | 'Ficha Socioeconômica' | 'Declaração Escolar' | 'Outro';
  tamanhoKb: number;
  dataUpload: string;
  usuarioUploadNome: string;
  urlSimulada?: string;
}

export interface AvaliacaoSocial {
  id: string;
  atendidoId: string;
  motivoReceberCesta: string;
  prioridade: PrioridadeSocial;
  rendaPerCapita: number;
  rendaFamiliarTotal: number;
  quantidadeMembrosFamilia: number;
  membrosFamilia: MembroFamiliar[];
  beneficiosSociais: string[]; // ex: Bolsa Família, BPC, Vale Gás
  tipoMoradia: 'Própria' | 'Alugada' | 'Cedida' | 'Área de Risco' | 'Outro';
  parecerTecnico: string;
  usuarioCadastroId: string;
  usuarioCadastroNome: string;
  dataHora: string;
  dataUltimaRevisao?: string;
}

export interface AcompanhamentoRegistro {
  id: string;
  atendidoId: string;
  atendidoNome: string;
  profissionalResponsavel: string; // ex: 'Eleni', 'Claudete', 'Rayssa', ou outro assistente
  profissionalCargo: string; // ex: 'Assistente Social (CRESS 45.812)', 'Técnica Social'
  usuarioId: string;
  usuarioNome: string;
  dataHora: string;
  tipo: TipoAcompanhamento;
  titulo: string;
  descricao: string;
  encaminhamentoPara?: string; // ex: CRAS Centro, UBS Capuava, Entrevista Jovem Aprendiz
  atualizacaoSituacaoFamiliar?: string;
  documentosAnexos: DocumentoSocial[];
  imutavel: boolean; // Registro permanente de auditoria social
  tags?: string[];
}

export interface DoacaoCesta {
  id: string;
  atendidoId: string;
  atendidoNome: string;
  atendidoTurma: string;
  atendidoPrograma: string;
  dataDoacao: string; // YYYY-MM-DD
  dataHoraRegistro: string;
  quantidade: number;
  tipoCestaId: string;
  tipoCestaNome: string;
  responsavelEntrega: string;
  status: StatusDoacao;
  observacoes?: string;
  reciboCodigo: string;
  prioridadeMomento: PrioridadeSocial;
}

export interface Atendido {
  id: string;
  // Dados Pessoais
  nomeCompleto: string;
  cpf: string;
  dataNascimento: string;
  telefone: string;
  email: string;
  endereco: Endereco;
  dataCadastro: string;
  status: StatusAtendido;
  fotoUrl?: string;

  // Dados Educacionais
  programaParticipante: ProgramaParticipante;
  turmaSala: string;
  periodo: PeriodoCurso;

  // Indicação
  colaboradorIndicouId: string;
  colaboradorIndicouNome: string;
  colaboradorIndicouCargo?: string;

  // Relações agregadas
  avaliacaoSocial?: AvaliacaoSocial;
  totalDoacoesRecebidas?: number;
  ultimaDoacaoData?: string;
  proximaDoacaoData?: string;
}

export interface Colaborador {
  id: string;
  nome: string;
  cargo: string;
  setor: string;
  email: string;
  telefone: string;
  ativo: boolean;
}

export interface ProgramaEducacional {
  id: string;
  nome: string;
  descricao: string;
  ativo: boolean;
  totalTurmas: number;
}

export interface TurmaSala {
  id: string;
  codigo: string;
  nome: string;
  programaId: string;
  periodo: PeriodoCurso;
  sala: string;
  capacidade: number;
  anoLetivo: string;
  ativo: boolean;
}

export interface TipoCesta {
  id: string;
  nome: string;
  descricao: string;
  itensResumo: string;
  pesoKg: number;
  ativo: boolean;
}

export interface PermissaoModulo {
  visualizar: boolean;
  criar: boolean;
  editar: boolean;
  excluir: boolean;
  emitirRelatorios: boolean;
}

export interface PermissoesPerfil {
  atendidos: PermissaoModulo;
  avaliacaoSocial: PermissaoModulo;
  acompanhamentos: PermissaoModulo;
  doacoes: PermissaoModulo;
  relatorios: PermissaoModulo;
  administracao: PermissaoModulo;
  auditoria: PermissaoModulo;
  bancoDados: PermissaoModulo;
}

export interface Perfil {
  id: string;
  nome: PerfilAcesso;
  descricao: string;
  permissoes: PermissoesPerfil;
}

export interface Usuario {
  id: string;
  nome: string;
  email: string;
  cargo: string;
  registroProfissional?: string; // ex: CRESS 45.812
  perfil: PerfilAcesso;
  ativo: boolean;
  avatarUrl?: string;
  ultimoAcesso?: string;
}

export interface LogAuditoria {
  id: string;
  usuarioId: string;
  usuarioNome: string;
  usuarioPerfil: string;
  dataHora: string;
  modulo: string;
  operacao: 'CRIACAO' | 'EDICAO' | 'EXCLUSAO' | 'CONSULTA' | 'RELATORIO_PDF' | 'LOGIN' | 'STATUS_ALTERADO';
  tabela: string;
  registroId: string;
  detalhes: string;
  ipSimulado: string;
}

export interface IndicadoresDashboard {
  totalAtendidos: number;
  atendidosAtivos: number;
  totalCestasEntregues: number;
  totalCestasMesAtual: number;
  totalCestasDoadas: number;
  totalFamiliasAtivas: number;
  totalCasosModerados: number;
  totalCasosAltos: number;
  atendidosPrioridadeAlta: number;
  atendidosPrioridadeModerada: number;
  mediaRendaPerCapita: number;
  rendaMediaPerCapita: number;
  proximasEntregasCount: number;
  entregasVencidas: number;
  entregasVencidasCount: number;
  atendidosPorPrograma: {
    preparatorio: number;
    aprendizagem: number;
    outros: number;
  };
  historicoMensal: Array<{ mes: string; total: number }>;
}

export interface InstituicaoConfig {
  nome: string;
  razaoSocial: string;
  cnpj: string;
  endereco: string;
  telefone: string;
  email: string;
  responsavelLegal: string;
  logoUrl: string;
}

