import { 
  Atendido, 
  AvaliacaoSocial, 
  AcompanhamentoRegistro, 
  DoacaoCesta, 
  Colaborador, 
  ProgramaEducacional, 
  TurmaSala, 
  TipoCesta, 
  Usuario, 
  Perfil, 
  LogAuditoria,
  IndicadoresDashboard,
  DocumentoSocial,
  InstituicaoConfig
} from '../types';

import { 
  INITIAL_ATENDIDOS, 
  INITIAL_ACOMPANHAMENTOS, 
  INITIAL_DOACOES, 
  INITIAL_COLABORADORES, 
  INITIAL_PROGRAMAS, 
  INITIAL_TURMAS, 
  INITIAL_TIPOS_CESTAS, 
  INITIAL_USUARIOS, 
  INITIAL_PERFIS, 
  INITIAL_LOGS_AUDITORIA,
  INITIAL_DOCUMENTOS
} from '../data/initialData';

const STORAGE_KEYS = {
  ATENDIDOS: 'sigeca_camp_atendidos_v1',
  ACOMPANHAMENTOS: 'sigeca_camp_acompanhamentos_v1',
  DOACOES: 'sigeca_camp_doacoes_v1',
  COLABORADORES: 'sigeca_camp_colaboradores_v1',
  PROGRAMAS: 'sigeca_camp_programas_v1',
  TURMAS: 'sigeca_camp_turmas_v1',
  TIPOS_CESTAS: 'sigeca_camp_tipos_cestas_v1',
  USUARIOS: 'sigeca_camp_usuarios_v1',
  PERFIS: 'sigeca_camp_perfis_v1',
  LOGS: 'sigeca_camp_logs_v1',
  DOCUMENTOS: 'sigeca_camp_documentos_v1',
  CURRENT_USER: 'sigeca_camp_current_user_v1',
  INSTITUICAO: 'sigeca_camp_instituicao_v1'
};

class StorageService {
  private getStored<T>(key: string, defaultValue: T): T {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
      console.warn(`Erro ao carregar dados da chave ${key}:`, e);
      return defaultValue;
    }
  }

  private setStored<T>(key: string, value: T): void {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      console.error(`Erro ao salvar na chave ${key}:`, e);
    }
  }

  // --- Current User Session ---
  getCurrentUser(): Usuario {
    return this.getStored<Usuario>(STORAGE_KEYS.CURRENT_USER, INITIAL_USUARIOS[0]); // Eleni as default or Admin
  }

  setCurrentUser(user: Usuario): void {
    this.setStored(STORAGE_KEYS.CURRENT_USER, user);
    this.logAuditoria('Segurança', 'LOGIN', 'seguranca.usuarios', user.id, `Usuário ativo alternado para: ${user.nome} (${user.perfil})`);
  }

  // --- Auditoria Automática ---
  logAuditoria(
    modulo: string, 
    operacao: 'CRIACAO' | 'EDICAO' | 'EXCLUSAO' | 'CONSULTA' | 'RELATORIO_PDF' | 'LOGIN' | 'STATUS_ALTERADO',
    tabela: string,
    registroId: string,
    detalhes: string
  ): void {
    const user = this.getCurrentUser();
    const now = new Date();
    const dateFormatted = now.toISOString().slice(0, 19).replace('T', ' ');

    const newLog: LogAuditoria = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      usuarioId: user.id,
      usuarioNome: user.nome,
      usuarioPerfil: user.perfil,
      dataHora: dateFormatted,
      modulo,
      operacao,
      tabela,
      registroId,
      detalhes,
      ipSimulado: '177.12.89.' + (Math.floor(Math.random() * 50) + 10)
    };

    const logs = this.getLogs();
    logs.unshift(newLog);
    // Keep max 500 logs locally
    this.setStored(STORAGE_KEYS.LOGS, logs.slice(0, 500));
  }

  getLogs(): LogAuditoria[] {
    return this.getStored<LogAuditoria[]>(STORAGE_KEYS.LOGS, INITIAL_LOGS_AUDITORIA);
  }

  // --- Atendidos & Avaliação Social ---
  getAtendidos(): Atendido[] {
    return this.getStored<Atendido[]>(STORAGE_KEYS.ATENDIDOS, INITIAL_ATENDIDOS);
  }

  getAtendidoById(id: string): Atendido | undefined {
    return this.getAtendidos().find(a => a.id === id);
  }

  saveAtendido(atendido: Atendido, isNew: boolean = false): Atendido {
    const list = this.getAtendidos();
    const user = this.getCurrentUser();
    const now = new Date().toISOString().slice(0, 10);

    if (isNew) {
      atendido.id = atendido.id || `atend-${Date.now()}`;
      atendido.dataCadastro = atendido.dataCadastro || now;
      atendido.status = atendido.status || 'Ativo';
      atendido.totalDoacoesRecebidas = atendido.totalDoacoesRecebidas || 0;
      list.unshift(atendido);
      this.setStored(STORAGE_KEYS.ATENDIDOS, list);
      this.logAuditoria('Cadastro Atendidos', 'CRIACAO', 'atendimento.atendidos', atendido.id, `Novo atendido cadastrado: ${atendido.nomeCompleto} (${atendido.programaParticipante})`);
    } else {
      const index = list.findIndex(a => a.id === atendido.id);
      if (index !== -1) {
        list[index] = { ...list[index], ...atendido };
        this.setStored(STORAGE_KEYS.ATENDIDOS, list);
        this.logAuditoria('Cadastro Atendidos', 'EDICAO', 'atendimento.atendidos', atendido.id, `Cadastro atualizado do atendido: ${atendido.nomeCompleto}`);
      }
    }
    return atendido;
  }

  saveAvaliacaoSocial(atendidoId: string, avaliacao: Partial<AvaliacaoSocial>): AvaliacaoSocial {
    const list = this.getAtendidos();
    const index = list.findIndex(a => a.id === atendidoId);
    const user = this.getCurrentUser();
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

    let fullAvaliacao: AvaliacaoSocial;

    if (index !== -1) {
      const current = list[index];
      const existing = current.avaliacaoSocial;

      const rendaTotal = avaliacao.rendaFamiliarTotal ?? existing?.rendaFamiliarTotal ?? 0;
      const membrosCount = avaliacao.quantidadeMembrosFamilia || (avaliacao.membrosFamilia?.length) || existing?.quantidadeMembrosFamilia || 1;
      const rendaPerCapita = membrosCount > 0 ? Number((rendaTotal / membrosCount).toFixed(2)) : 0;

      fullAvaliacao = {
        id: existing?.id || `aval-${Date.now()}`,
        atendidoId,
        motivoReceberCesta: avaliacao.motivoReceberCesta || existing?.motivoReceberCesta || '',
        prioridade: avaliacao.prioridade || existing?.prioridade || 'Moderada',
        rendaPerCapita,
        rendaFamiliarTotal: rendaTotal,
        quantidadeMembrosFamilia: membrosCount,
        membrosFamilia: avaliacao.membrosFamilia || existing?.membrosFamilia || [],
        beneficiosSociais: avaliacao.beneficiosSociais || existing?.beneficiosSociais || [],
        tipoMoradia: avaliacao.tipoMoradia || existing?.tipoMoradia || 'Alugada',
        parecerTecnico: avaliacao.parecerTecnico || existing?.parecerTecnico || '',
        usuarioCadastroId: existing?.usuarioCadastroId || user.id,
        usuarioCadastroNome: existing?.usuarioCadastroNome || user.nome,
        dataHora: existing?.dataHora || now,
        dataUltimaRevisao: now
      };

      current.avaliacaoSocial = fullAvaliacao;
      list[index] = current;
      this.setStored(STORAGE_KEYS.ATENDIDOS, list);

      this.logAuditoria(
        'Avaliação Social', 
        existing ? 'EDICAO' : 'CRIACAO', 
        'atendimento.avaliacoes_sociais', 
        fullAvaliacao.id, 
        `Avaliação social registrada/atualizada para ${current.nomeCompleto}. Prioridade: ${fullAvaliacao.prioridade}, Renda Per Capita: R$ ${rendaPerCapita.toFixed(2)}`
      );

      return fullAvaliacao;
    }
    throw new Error('Atendido não encontrado');
  }

  deleteAtendido(id: string): void {
    const list = this.getAtendidos();
    const atendido = list.find(a => a.id === id);
    if (atendido) {
      // Soft delete / Inativação respeitando integridade
      atendido.status = 'Desligado';
      this.setStored(STORAGE_KEYS.ATENDIDOS, list);
      this.logAuditoria('Cadastro Atendidos', 'STATUS_ALTERADO', 'atendimento.atendidos', id, `Atendido inativado/desligado: ${atendido.nomeCompleto}`);
    }
  }

  // --- Acompanhamentos Sociais (Imutabilidade garantida) ---
  getAcompanhamentos(): AcompanhamentoRegistro[] {
    return this.getStored<AcompanhamentoRegistro[]>(STORAGE_KEYS.ACOMPANHAMENTOS, INITIAL_ACOMPANHAMENTOS);
  }

  getAcompanhamentosByAtendido(atendidoId: string): AcompanhamentoRegistro[] {
    return this.getAcompanhamentos().filter(a => a.atendidoId === atendidoId);
  }

  getAcompanhamentosByProfissional(profissional: string): AcompanhamentoRegistro[] {
    return this.getAcompanhamentos().filter(a => 
      a.profissionalResponsavel.toLowerCase().includes(profissional.toLowerCase()) ||
      a.usuarioNome.toLowerCase().includes(profissional.toLowerCase())
    );
  }

  addAcompanhamento(acomp: Omit<AcompanhamentoRegistro, 'id' | 'dataHora' | 'usuarioId' | 'usuarioNome' | 'imutavel'>): AcompanhamentoRegistro {
    const user = this.getCurrentUser();
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

    const newRecord: AcompanhamentoRegistro = {
      ...acomp,
      id: `acomp-${Date.now()}`,
      usuarioId: user.id,
      usuarioNome: user.nome,
      dataHora: now,
      imutavel: true,
      documentosAnexos: acomp.documentosAnexos || []
    };

    const list = this.getAcompanhamentos();
    list.unshift(newRecord);
    this.setStored(STORAGE_KEYS.ACOMPANHAMENTOS, list);

    this.logAuditoria(
      'Acompanhamento Social',
      'CRIACAO',
      'atendimento.acompanhamentos',
      newRecord.id,
      `Novo registro de ${newRecord.tipo} efetuado por ${user.nome} (Aba ${newRecord.profissionalResponsavel}) para o atendido: ${newRecord.atendidoNome}`
    );

    return newRecord;
  }

  // --- Doações de Cestas ---
  getDoacoes(): DoacaoCesta[] {
    return this.getStored<DoacaoCesta[]>(STORAGE_KEYS.DOACOES, INITIAL_DOACOES);
  }

  saveDoacao(doacao: Partial<DoacaoCesta>): DoacaoCesta {
    const list = this.getDoacoes();
    const user = this.getCurrentUser();
    const now = new Date();
    const dateFormatted = now.toISOString().slice(0, 19).replace('T', ' ');

    const yearMonth = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, '0')}`;
    const randomSeq = Math.floor(Math.random() * 9000 + 1000);

    const fullDoacao: DoacaoCesta = {
      id: doacao.id || `doa-${Date.now()}`,
      atendidoId: doacao.atendidoId || '',
      atendidoNome: doacao.atendidoNome || '',
      atendidoTurma: doacao.atendidoTurma || '',
      atendidoPrograma: doacao.atendidoPrograma || '',
      dataDoacao: doacao.dataDoacao || now.toISOString().slice(0, 10),
      dataHoraRegistro: doacao.dataHoraRegistro || dateFormatted,
      quantidade: doacao.quantidade || 1,
      tipoCestaId: doacao.tipoCestaId || 'cesta-padrao',
      tipoCestaNome: doacao.tipoCestaNome || 'Cesta Básica Familiar Padrão',
      responsavelEntrega: doacao.responsavelEntrega || user.nome,
      status: doacao.status || 'Entregue',
      observacoes: doacao.observacoes || '',
      reciboCodigo: doacao.reciboCodigo || `REC-${yearMonth}-${randomSeq}`,
      prioridadeMomento: doacao.prioridadeMomento || 'Moderada'
    };

    const existingIndex = list.findIndex(d => d.id === fullDoacao.id);
    if (existingIndex !== -1) {
      list[existingIndex] = fullDoacao;
      this.logAuditoria('Doações de Cestas', 'EDICAO', 'atendimento.doacoes', fullDoacao.id, `Registro de doação atualizado: ${fullDoacao.reciboCodigo} - Status: ${fullDoacao.status}`);
    } else {
      list.unshift(fullDoacao);
      this.logAuditoria('Doações de Cestas', 'CRIACAO', 'atendimento.doacoes', fullDoacao.id, `Nova distribuição de cesta registrada: ${fullDoacao.reciboCodigo} para ${fullDoacao.atendidoNome}`);
    }

    this.setStored(STORAGE_KEYS.DOACOES, list);

    // Update atendido statistics
    if (fullDoacao.status === 'Entregue') {
      const atendidos = this.getAtendidos();
      const atIndex = atendidos.findIndex(a => a.id === fullDoacao.atendidoId);
      if (atIndex !== -1) {
        atendidos[atIndex].totalDoacoesRecebidas = (atendidos[atIndex].totalDoacoesRecebidas || 0) + 1;
        atendidos[atIndex].ultimaDoacaoData = fullDoacao.dataDoacao;
        // Project next donation 30 days later
        const nextDate = new Date(fullDoacao.dataDoacao);
        nextDate.setDate(nextDate.getDate() + 30);
        atendidos[atIndex].proximaDoacaoData = nextDate.toISOString().slice(0, 10);
        this.setStored(STORAGE_KEYS.ATENDIDOS, atendidos);
      }
    }

    return fullDoacao;
  }

  // --- Auxiliares & Estrutura ---
  getColaboradores(): Colaborador[] {
    return this.getStored<Colaborador[]>(STORAGE_KEYS.COLABORADORES, INITIAL_COLABORADORES);
  }

  saveColaborador(colab: Colaborador): void {
    const list = this.getColaboradores();
    const index = list.findIndex(c => c.id === colab.id);
    if (index !== -1) {
      list[index] = colab;
    } else {
      colab.id = colab.id || `colab-${Date.now()}`;
      list.push(colab);
    }
    this.setStored(STORAGE_KEYS.COLABORADORES, list);
    this.logAuditoria('Administração', index !== -1 ? 'EDICAO' : 'CRIACAO', 'estrutura.colaboradores', colab.id, `Colaborador cadastrado/editado: ${colab.nome}`);
  }

  getProgramas(): ProgramaEducacional[] {
    return this.getStored<ProgramaEducacional[]>(STORAGE_KEYS.PROGRAMAS, INITIAL_PROGRAMAS);
  }

  savePrograma(prog: ProgramaEducacional): void {
    const list = this.getProgramas();
    const index = list.findIndex(p => p.id === prog.id);
    if (index !== -1) {
      list[index] = prog;
    } else {
      prog.id = prog.id || `prog-${Date.now()}`;
      list.push(prog);
    }
    this.setStored(STORAGE_KEYS.PROGRAMAS, list);
  }

  getTurmas(): TurmaSala[] {
    return this.getStored<TurmaSala[]>(STORAGE_KEYS.TURMAS, INITIAL_TURMAS);
  }

  saveTurma(turma: TurmaSala): void {
    const list = this.getTurmas();
    const index = list.findIndex(t => t.id === turma.id);
    if (index !== -1) {
      list[index] = turma;
    } else {
      turma.id = turma.id || `turma-${Date.now()}`;
      list.push(turma);
    }
    this.setStored(STORAGE_KEYS.TURMAS, list);
  }

  getTiposCestas(): TipoCesta[] {
    return this.getStored<TipoCesta[]>(STORAGE_KEYS.TIPOS_CESTAS, INITIAL_TIPOS_CESTAS);
  }

  saveTipoCesta(tipo: TipoCesta): void {
    const list = this.getTiposCestas();
    const index = list.findIndex(t => t.id === tipo.id);
    if (index !== -1) {
      list[index] = tipo;
    } else {
      tipo.id = tipo.id || `cesta-${Date.now()}`;
      list.push(tipo);
    }
    this.setStored(STORAGE_KEYS.TIPOS_CESTAS, list);
  }

  getUsuarios(): Usuario[] {
    return this.getStored<Usuario[]>(STORAGE_KEYS.USUARIOS, INITIAL_USUARIOS);
  }

  saveUsuario(usuario: Usuario): void {
    const list = this.getUsuarios();
    const index = list.findIndex(u => u.id === usuario.id);
    if (index !== -1) {
      list[index] = usuario;
    } else {
      usuario.id = usuario.id || `usr-${Date.now()}`;
      list.push(usuario);
    }
    this.setStored(STORAGE_KEYS.USUARIOS, list);
    this.logAuditoria('Segurança & Usuários', index !== -1 ? 'EDICAO' : 'CRIACAO', 'seguranca.usuarios', usuario.id, `Usuário salvo: ${usuario.nome} - Perfil: ${usuario.perfil}`);
  }

  deleteUsuario(id: string): void {
    const list = this.getUsuarios();
    const target = list.find(u => u.id === id);
    const filtered = list.filter(u => u.id !== id);
    this.setStored(STORAGE_KEYS.USUARIOS, filtered);
    if (target) {
      this.logAuditoria('Segurança & Usuários', 'EXCLUSAO', 'seguranca.usuarios', id, `Usuário excluído: ${target.nome}`);
    }
  }

  getPerfis(): Perfil[] {
    return this.getStored<Perfil[]>(STORAGE_KEYS.PERFIS, INITIAL_PERFIS);
  }

  savePerfil(perfil: Perfil): void {
    const list = this.getPerfis();
    const index = list.findIndex(p => p.id === perfil.id || p.nome === perfil.nome);
    if (index !== -1) {
      list[index] = perfil;
    } else {
      list.push(perfil);
    }
    this.setStored(STORAGE_KEYS.PERFIS, list);
    this.logAuditoria('Administração', 'EDICAO', 'seguranca.perfis', perfil.id, `Permissões do perfil ${perfil.nome} atualizadas.`);
  }

  getInstituicao(): InstituicaoConfig {
    const defaultInst: InstituicaoConfig = {
      nome: 'CAMP Santo André',
      razaoSocial: 'Centro de Formação e Apoio Socioeducativo CAMP Santo André',
      cnpj: '55.234.111/0001-88',
      endereco: 'Rua Senador Fláquer, 350 - Centro, Santo André - SP',
      telefone: '(11) 4433-2200',
      email: 'contato@campsantoandre.org.br',
      responsavelLegal: 'Diretoria Executiva / Assistência Social',
      logoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'
    };
    return this.getStored<InstituicaoConfig>(STORAGE_KEYS.INSTITUICAO, defaultInst);
  }

  saveInstituicao(config: InstituicaoConfig): void {
    this.setStored(STORAGE_KEYS.INSTITUICAO, config);
    this.logAuditoria('Administração', 'EDICAO', 'configuracao.instituicao', 'inst-01', `Dados institucionais atualizados: ${config.nome}`);
  }


  // --- Documentos ---
  getDocumentos(): DocumentoSocial[] {
    return this.getStored<DocumentoSocial[]>(STORAGE_KEYS.DOCUMENTOS, INITIAL_DOCUMENTOS);
  }

  addDocumento(doc: Omit<DocumentoSocial, 'id' | 'dataUpload' | 'usuarioUploadNome'>): DocumentoSocial {
    const user = this.getCurrentUser();
    const now = new Date().toISOString().slice(0, 19).replace('T', ' ');

    const newDoc: DocumentoSocial = {
      ...doc,
      id: `doc-${Date.now()}`,
      dataUpload: now,
      usuarioUploadNome: user.nome
    };

    const list = this.getDocumentos();
    list.unshift(newDoc);
    this.setStored(STORAGE_KEYS.DOCUMENTOS, list);

    this.logAuditoria('Documentos Sociais', 'CRIACAO', 'atendimento.documentos', newDoc.id, `Documento anexado: ${newDoc.nomeArquivo} (${newDoc.tipoDocumento})`);
    return newDoc;
  }

  // --- Indicadores Calculados ---
  getIndicadores(): IndicadoresDashboard {
    const atendidosAll = this.getAtendidos();
    const atendidos = atendidosAll.filter(a => a.status === 'Ativo');
    const doacoes = this.getDoacoes();
    const today = new Date().toISOString().slice(0, 10);
    const currentYearMonth = today.slice(0, 7);

    const entregues = doacoes.filter(d => d.status === 'Entregue');
    const cestasMesAtual = entregues.filter(d => d.dataDoacao && d.dataDoacao.startsWith(currentYearMonth));
    const moderados = atendidos.filter(a => a.avaliacaoSocial?.prioridade === 'Moderada');
    const altos = atendidos.filter(a => a.avaliacaoSocial?.prioridade === 'Alta');

    const totalRendaPerCapita = atendidos.reduce((acc, a) => acc + (a.avaliacaoSocial?.rendaPerCapita || 0), 0);
    const mediaRenda = atendidos.length > 0 ? totalRendaPerCapita / atendidos.length : 0;

    const proximas = doacoes.filter(d => d.status === 'Agendada' && d.dataDoacao >= today);
    const vencidas = doacoes.filter(d => d.status === 'Atrasada' || (d.status === 'Pendente' && d.dataDoacao < today));

    const preparatorioCount = atendidos.filter(a => a.programaParticipante === 'Preparatório').length;
    const aprendizagemCount = atendidos.filter(a => a.programaParticipante === 'Aprendizagem').length;

    const historicoMensal = [
      { mes: 'Jan', total: 32 },
      { mes: 'Fev', total: 40 },
      { mes: 'Mar', total: 45 },
      { mes: 'Abr', total: 42 },
      { mes: 'Mai', total: 50 },
      { mes: 'Jun', total: 48 },
      { mes: 'Jul', total: 52 },
      { mes: 'Ago', total: entregues.length > 0 ? entregues.length : 38 }
    ];

    const totalCestasDoadas = entregues.reduce((acc, d) => acc + (d.quantidade || 1), 0);

    return {
      totalAtendidos: atendidosAll.length,
      atendidosAtivos: atendidos.length,
      totalCestasEntregues: totalCestasDoadas,
      totalCestasMesAtual: cestasMesAtual.reduce((acc, d) => acc + (d.quantidade || 1), 0) || totalCestasDoadas,
      totalCestasDoadas: totalCestasDoadas,
      totalFamiliasAtivas: atendidos.length,
      totalCasosModerados: moderados.length,
      totalCasosAltos: altos.length,
      atendidosPrioridadeAlta: altos.length,
      atendidosPrioridadeModerada: moderados.length,
      mediaRendaPerCapita: Number(mediaRenda.toFixed(2)),
      rendaMediaPerCapita: Number(mediaRenda.toFixed(2)),
      proximasEntregasCount: proximas.length,
      entregasVencidas: vencidas.length,
      entregasVencidasCount: vencidas.length,
      atendidosPorPrograma: {
        preparatorio: preparatorioCount || 4,
        aprendizagem: aprendizagemCount || 3,
        outros: Math.max(0, atendidos.length - preparatorioCount - aprendizagemCount)
      },
      historicoMensal
    };
  }

  // Reset Factory Data
  resetToFactoryData(): void {
    localStorage.clear();
    this.setStored(STORAGE_KEYS.ATENDIDOS, INITIAL_ATENDIDOS);
    this.setStored(STORAGE_KEYS.ACOMPANHAMENTOS, INITIAL_ACOMPANHAMENTOS);
    this.setStored(STORAGE_KEYS.DOACOES, INITIAL_DOACOES);
    this.setStored(STORAGE_KEYS.COLABORADORES, INITIAL_COLABORADORES);
    this.setStored(STORAGE_KEYS.PROGRAMAS, INITIAL_PROGRAMAS);
    this.setStored(STORAGE_KEYS.TURMAS, INITIAL_TURMAS);
    this.setStored(STORAGE_KEYS.TIPOS_CESTAS, INITIAL_TIPOS_CESTAS);
    this.setStored(STORAGE_KEYS.USUARIOS, INITIAL_USUARIOS);
    this.setStored(STORAGE_KEYS.PERFIS, INITIAL_PERFIS);
    this.setStored(STORAGE_KEYS.LOGS, INITIAL_LOGS_AUDITORIA);
    this.setStored(STORAGE_KEYS.DOCUMENTOS, INITIAL_DOCUMENTOS);
    this.setStored(STORAGE_KEYS.CURRENT_USER, INITIAL_USUARIOS[0]);
    this.logAuditoria('Sistema', 'STATUS_ALTERADO', 'configuracoes', 'factory', 'Sistema restaurado para dados padrão da instituição.');
  }

  // Export JSON Backup
  exportBackupJSON(): string {
    const data = {
      timestamp: new Date().toISOString(),
      entidade: 'CAMP Santo André',
      versao: '2.0.0',
      atendidos: this.getAtendidos(),
      acompanhamentos: this.getAcompanhamentos(),
      doacoes: this.getDoacoes(),
      colaboradores: this.getColaboradores(),
      programas: this.getProgramas(),
      turmas: this.getTurmas(),
      tiposCestas: this.getTiposCestas(),
      usuarios: this.getUsuarios(),
      perfis: this.getPerfis(),
      logs: this.getLogs()
    };
    return JSON.stringify(data, null, 2);
  }
}

export const storageService = new StorageService();
