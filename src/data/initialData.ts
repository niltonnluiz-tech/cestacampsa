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
  DocumentoSocial
} from '../types';

export const INITIAL_USUARIOS: Usuario[] = [
  {
    id: 'usr-eleni',
    nome: 'Eleni Maria da Silva',
    email: 'eleni.social@campsantoandre.org.br',
    cargo: 'Assistente Social',
    registroProfissional: 'CRESS/SP 45.812',
    perfil: 'Assistente Social',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-20 09:30'
  },
  {
    id: 'usr-claudete',
    nome: 'Claudete Santos Moreira',
    email: 'claudete.tecnica@campsantoandre.org.br',
    cargo: 'Técnica Social / Orientadora',
    registroProfissional: 'Reg. Social 12.904',
    perfil: 'Assistente Social',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-20 08:45'
  },
  {
    id: 'usr-rayssa',
    nome: 'Rayssa Almeida Pinheiro',
    email: 'rayssa.psico@campsantoandre.org.br',
    cargo: 'Psicóloga Social / Coordenação',
    registroProfissional: 'CRP 06/118.420',
    perfil: 'Assistente Social',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-20 10:15'
  },
  {
    id: 'usr-admin',
    nome: 'Carlos Eduardo Nogueira',
    email: 'admin.geral@campsantoandre.org.br',
    cargo: 'Administrador do Sistema / TI',
    perfil: 'Administrador',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-20 10:05'
  },
  {
    id: 'usr-coord',
    nome: 'Mariana Lima Valente',
    email: 'mariana.coord@campsantoandre.org.br',
    cargo: 'Coordenadora Pedagógica',
    perfil: 'Coordenação',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-19 16:40'
  },
  {
    id: 'usr-leitura',
    nome: 'Visitante / Auditoria',
    email: 'auditor.consulta@campsantoandre.org.br',
    cargo: 'Analista de Compliance',
    perfil: 'Somente Leitura',
    ativo: true,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    ultimoAcesso: '2026-08-18 11:20'
  }
];

export const INITIAL_COLABORADORES: Colaborador[] = [
  {
    id: 'colab-1',
    nome: 'Prof. Roberto Silveira',
    cargo: 'Instrutor de Informática e Cidadania',
    setor: 'Corpo Docente',
    email: 'roberto.silveira@campsantoandre.org.br',
    telefone: '(11) 98765-4321',
    ativo: true
  },
  {
    id: 'colab-2',
    nome: 'Profa. Juliana Mendes',
    cargo: 'Instrutora de Comunicação e Expressão',
    setor: 'Corpo Docente',
    email: 'juliana.mendes@campsantoandre.org.br',
    telefone: '(11) 97654-3210',
    ativo: true
  },
  {
    id: 'colab-3',
    nome: 'Eleni Maria da Silva',
    cargo: 'Assistente Social Titular',
    setor: 'Serviço Social',
    email: 'eleni.social@campsantoandre.org.br',
    telefone: '(11) 96543-2109',
    ativo: true
  },
  {
    id: 'colab-4',
    nome: 'Claudete Santos Moreira',
    cargo: 'Técnica de Acompanhamento Social',
    setor: 'Serviço Social',
    email: 'claudete.tecnica@campsantoandre.org.br',
    telefone: '(11) 95432-1098',
    ativo: true
  },
  {
    id: 'colab-5',
    nome: 'Rayssa Almeida Pinheiro',
    cargo: 'Psicóloga Institucional',
    setor: 'Núcleo Psicossocial',
    email: 'rayssa.psico@campsantoandre.org.br',
    telefone: '(11) 94321-0987',
    ativo: true
  },
  {
    id: 'colab-6',
    nome: 'Marcos Vinícius Santana',
    cargo: 'Agente de Inserção e Vagas no Mercado',
    setor: 'Núcleo de Aprendizagem',
    email: 'marcos.vagas@campsantoandre.org.br',
    telefone: '(11) 93210-9876',
    ativo: true
  }
];

export const INITIAL_PROGRAMAS: ProgramaEducacional[] = [
  {
    id: 'prog-prep',
    nome: 'Preparatório',
    descricao: 'Programa de Formação Básica e Cidadania para jovens em vulnerabilidade social preparando para o mercado de trabalho.',
    ativo: true,
    totalTurmas: 2
  },
  {
    id: 'prog-aprend',
    nome: 'Aprendizagem',
    descricao: 'Programa de Inserção Profissional (Lei da Aprendizagem 10.097/00) integrado com empresas conveniadas do Grande ABC.',
    ativo: true,
    totalTurmas: 3
  }
];

export const INITIAL_TURMAS: TurmaSala[] = [
  {
    id: 'turma-prep-m1',
    codigo: 'PREP-2026-M1',
    nome: 'Turma Preparatório 01 - Manhã',
    programaId: 'prog-prep',
    periodo: 'Manhã',
    sala: 'Sala 02 - Bloco A',
    capacidade: 35,
    anoLetivo: '2026',
    ativo: true
  },
  {
    id: 'turma-prep-t1',
    codigo: 'PREP-2026-T1',
    nome: 'Turma Preparatório 02 - Tarde',
    programaId: 'prog-prep',
    periodo: 'Tarde',
    sala: 'Sala 02 - Bloco A',
    capacidade: 35,
    anoLetivo: '2026',
    ativo: true
  },
  {
    id: 'turma-aprend-m1',
    codigo: 'APREND-2026-M1',
    nome: 'Turma Aprendizagem Aux. Adm - Manhã',
    programaId: 'prog-aprend',
    periodo: 'Manhã',
    sala: 'Sala 04 - Bloco B',
    capacidade: 30,
    anoLetivo: '2026',
    ativo: true
  },
  {
    id: 'turma-aprend-t2',
    codigo: 'APREND-2026-T2',
    nome: 'Turma Aprendizagem Logística - Tarde',
    programaId: 'prog-aprend',
    periodo: 'Tarde',
    sala: 'Sala 05 - Bloco B',
    capacidade: 30,
    anoLetivo: '2026',
    ativo: true
  }
];

export const INITIAL_TIPOS_CESTAS: TipoCesta[] = [
  {
    id: 'cesta-padrao',
    nome: 'Cesta Básica Familiar Padrão',
    descricao: 'Cesta completa com grãos, enlatados, óleo, lácteos e kit essencial para família de 4 a 6 pessoas.',
    itensResumo: '10kg Arroz, 4kg Feijão Carioca, 3L Óleo, 3kg Açúcar, 3 pct Macarrão, 2 Leite em pó, Farinhas, Café, Biscoito, Sardinha e Molho',
    pesoKg: 24,
    ativo: true
  },
  {
    id: 'cesta-nutri',
    nome: 'Cesta Nutricional Especial (Fortificada)',
    descricao: 'Composição com foco em segurança alimentar para famílias com idosos ou crianças em idade pré-escolar.',
    itensResumo: 'Arroz Integral, Feijão Preto, Aveia, Proteína de Soja, Leite Integral, Azeite, Farinha de Aveia, Cacau, Suplementos e Hortifrúti',
    pesoKg: 26,
    ativo: true
  },
  {
    id: 'cesta-emergencial',
    nome: 'Cesta de Apoio Emergencial',
    descricao: 'Cesta de pronta resposta para situações de vulnerabilidade crítica temporária ou calamidade.',
    itensResumo: '5kg Arroz, 2kg Feijão, 2L Óleo, 2kg Açúcar, 2 pct Macarrão, Sal, Café, Biscoito e Produtos de Higiene básica',
    pesoKg: 16,
    ativo: true
  }
];

export const INITIAL_DOCUMENTOS: DocumentoSocial[] = [
  {
    id: 'doc-1',
    atendidoId: 'atend-1',
    nomeArquivo: 'comprovante_residencia_vila_luzita.pdf',
    tipoDocumento: 'Comprovante Residência',
    tamanhoKb: 420,
    dataUpload: '2026-08-05 14:20',
    usuarioUploadNome: 'Eleni Maria da Silva',
    urlSimulada: '#'
  },
  {
    id: 'doc-2',
    atendidoId: 'atend-1',
    nomeArquivo: 'ficha_socioeconomica_cadunico.pdf',
    tipoDocumento: 'Ficha Socioeconômica',
    tamanhoKb: 850,
    dataUpload: '2026-08-05 14:25',
    usuarioUploadNome: 'Eleni Maria da Silva',
    urlSimulada: '#'
  },
  {
    id: 'doc-3',
    atendidoId: 'atend-2',
    nomeArquivo: 'declaracao_escolar_ee_amancio.pdf',
    tipoDocumento: 'Declaração Escolar',
    tamanhoKb: 310,
    dataUpload: '2026-08-10 11:10',
    usuarioUploadNome: 'Claudete Santos Moreira',
    urlSimulada: '#'
  },
  {
    id: 'doc-4',
    atendidoId: 'atend-3',
    nomeArquivo: 'laudo_social_cras_utinga.pdf',
    tipoDocumento: 'Laudo Médico',
    tamanhoKb: 620,
    dataUpload: '2026-08-12 16:30',
    usuarioUploadNome: 'Rayssa Almeida Pinheiro',
    urlSimulada: '#'
  }
];

export const INITIAL_ATENDIDOS: Atendido[] = [
  {
    id: 'atend-1',
    nomeCompleto: 'Gabriel Henrique dos Santos Silva',
    cpf: '438.912.758-04',
    dataNascimento: '2008-04-14',
    telefone: '(11) 98124-5511',
    email: 'gabriel.santos@email.com',
    endereco: {
      logradouro: 'Rua das Oliveiras',
      numero: '245',
      complemento: 'Casa 2 Fundos',
      bairro: 'Vila Luzita',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09170-340'
    },
    dataCadastro: '2026-02-10',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Preparatório',
    turmaSala: 'Turma Preparatório 01 - Manhã',
    periodo: 'Manhã',
    colaboradorIndicouId: 'colab-1',
    colaboradorIndicouNome: 'Prof. Roberto Silveira',
    colaboradorIndicouCargo: 'Instrutor de Informática e Cidadania',
    totalDoacoesRecebidas: 6,
    ultimaDoacaoData: '2026-08-15',
    proximaDoacaoData: '2026-09-15',
    avaliacaoSocial: {
      id: 'aval-1',
      atendidoId: 'atend-1',
      motivoReceberCesta: 'Família composta por 5 integrantes monoparental (mãe solo diarista com renda instável). Gabriel é o filho mais velho e busca a formação no CAMP para auxiliar no sustento. Residem em imóvel alugado na Vila Luzita com risco de inadimplência e insegurança alimentar moderada a grave.',
      prioridade: 'Alta',
      rendaPerCapita: 180.00,
      rendaFamiliarTotal: 900.00,
      quantidadeMembrosFamilia: 5,
      membrosFamilia: [
        { id: 'm-1', nome: 'Luciana dos Santos (Mãe)', parentesco: 'Mãe', idade: 42, ocupacao: 'Diarista autônoma', renda: 600 },
        { id: 'm-2', nome: 'Gabriel Henrique (Atendido)', parentesco: 'Filho (Atendido)', idade: 17, ocupacao: 'Estudante CAMP', renda: 0 },
        { id: 'm-3', nome: 'Ana Beatriz dos Santos', parentesco: 'Irmã', idade: 12, ocupacao: 'Estudante', renda: 0 },
        { id: 'm-4', nome: 'Lucas Matheus dos Santos', parentesco: 'Irmão', idade: 8, ocupacao: 'Estudante', renda: 0 },
        { id: 'm-5', nome: 'Maria de Lourdes (Avó)', parentesco: 'Avó', idade: 68, ocupacao: 'Sem benefício', renda: 300 }
      ],
      beneficiosSociais: ['Bolsa Família', 'Vale Gás'],
      tipoMoradia: 'Alugada',
      parecerTecnico: 'Caso de extrema relevância com recomendação de concessão mensal contínua de Cesta Básica Familiar Padrão e inclusão prioritária no processo de seleção do Jovem Aprendiz.',
      usuarioCadastroId: 'usr-eleni',
      usuarioCadastroNome: 'Eleni Maria da Silva',
      dataHora: '2026-02-12 10:14',
      dataUltimaRevisao: '2026-08-05 14:30'
    }
  },
  {
    id: 'atend-2',
    nomeCompleto: 'Beatriz Vitória Ferreira Oliveira',
    cpf: '512.634.908-72',
    dataNascimento: '2007-11-20',
    telefone: '(11) 97412-8899',
    email: 'beatriz.vitoria@email.com',
    endereco: {
      logradouro: 'Av. Martim Francisco',
      numero: '1120',
      complemento: 'Apto 12 Bloco C',
      bairro: 'Utinga',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09220-700'
    },
    dataCadastro: '2026-03-01',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Aprendizagem',
    turmaSala: 'Turma Aprendizagem Aux. Adm - Manhã',
    periodo: 'Manhã',
    colaboradorIndicouId: 'colab-3',
    colaboradorIndicouNome: 'Eleni Maria da Silva',
    colaboradorIndicouCargo: 'Assistente Social Titular',
    totalDoacoesRecebidas: 5,
    ultimaDoacaoData: '2026-08-10',
    proximaDoacaoData: '2026-09-10',
    avaliacaoSocial: {
      id: 'aval-2',
      atendidoId: 'atend-2',
      motivoReceberCesta: 'Pai desempregado há 8 meses em tratamento de saúde pós-cirúrgico. A mãe trabalha como auxiliar de limpeza terceirizada. Família com despesas médicas elevadas não cobertas pelo SUS.',
      prioridade: 'Moderada',
      rendaPerCapita: 360.00,
      rendaFamiliarTotal: 1440.00,
      quantidadeMembrosFamilia: 4,
      membrosFamilia: [
        { id: 'm-21', nome: 'Marcos de Oliveira', parentesco: 'Pai', idade: 49, ocupacao: 'Desempregado (Convalescença)', renda: 0 },
        { id: 'm-22', nome: 'Renata Ferreira', parentesco: 'Mãe', idade: 45, ocupacao: 'Auxiliar de Limpeza', renda: 1440 },
        { id: 'm-23', nome: 'Beatriz Vitória (Atendida)', parentesco: 'Filha (Atendida)', idade: 18, ocupacao: 'Jovem Aprendiz CAMP', renda: 0 },
        { id: 'm-24', nome: 'Pedro Henrique', parentesco: 'Irmão', idade: 14, ocupacao: 'Estudante', renda: 0 }
      ],
      beneficiosSociais: ['Tarifa Social de Energia'],
      tipoMoradia: 'Alugada',
      parecerTecnico: 'Concessão de Cesta Padrão bimestral ou sob demanda conforme evolução da contratação efetiva como jovem aprendiz.',
      usuarioCadastroId: 'usr-claudete',
      usuarioCadastroNome: 'Claudete Santos Moreira',
      dataHora: '2026-03-05 15:45'
    }
  },
  {
    id: 'atend-3',
    nomeCompleto: 'Kauã Leonardo de Souza Ramos',
    cpf: '389.214.878-19',
    dataNascimento: '2008-09-03',
    telefone: '(11) 96325-1100',
    email: 'kaua.ramos@email.com',
    endereco: {
      logradouro: 'Rua do Oratório',
      numero: '3890',
      complemento: '',
      bairro: 'Parque Novo Oratório',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09250-000'
    },
    dataCadastro: '2026-01-18',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Preparatório',
    turmaSala: 'Turma Preparatório 02 - Tarde',
    periodo: 'Tarde',
    colaboradorIndicouId: 'colab-2',
    colaboradorIndicouNome: 'Profa. Juliana Mendes',
    colaboradorIndicouCargo: 'Instrutora de Comunicação e Expressão',
    totalDoacoesRecebidas: 7,
    ultimaDoacaoData: '2026-07-28',
    proximaDoacaoData: '2026-08-28',
    avaliacaoSocial: {
      id: 'aval-3',
      atendidoId: 'atend-3',
      motivoReceberCesta: 'Família reside em moradia cedida por parentes com 6 pessoas no mesmo lote. Avô acamado necessitando de cuidados contínuos. Kauã demonstrou excelente assiduidade e comprometimento pedagógico nas oficinas do CAMP.',
      prioridade: 'Alta',
      rendaPerCapita: 133.33,
      rendaFamiliarTotal: 800.00,
      quantidadeMembrosFamilia: 6,
      membrosFamilia: [
        { id: 'm-31', nome: 'Tereza Ramos (Mãe)', parentesco: 'Mãe', idade: 39, ocupacao: 'Costureira informal', renda: 800 },
        { id: 'm-32', nome: 'Kauã Leonardo (Atendido)', parentesco: 'Filho (Atendido)', idade: 17, ocupacao: 'Estudante CAMP', renda: 0 },
        { id: 'm-33', nome: 'Guilherme Ramos', parentesco: 'Irmão', idade: 15, ocupacao: 'Estudante', renda: 0 },
        { id: 'm-34', nome: 'Juliana Ramos', parentesco: 'Irmã', idade: 10, ocupacao: 'Estudante', renda: 0 },
        { id: 'm-35', nome: 'Severino Ramos', parentesco: 'Avô', idade: 73, ocupacao: 'Sem renda', renda: 0 },
        { id: 'm-36', nome: 'Cleide Ramos', parentesco: 'Tia', idade: 35, ocupacao: 'Sem ocupação', renda: 0 }
      ],
      beneficiosSociais: ['Bolsa Família', 'BPC (Em análise no INSS)'],
      tipoMoradia: 'Cedida',
      parecerTecnico: 'Concessão emergencial e regular mensal de cesta nutricional com acompanhamento psicossocial contínuo.',
      usuarioCadastroId: 'usr-rayssa',
      usuarioCadastroNome: 'Rayssa Almeida Pinheiro',
      dataHora: '2026-01-22 09:20'
    }
  },
  {
    id: 'atend-4',
    nomeCompleto: 'Yasmin Caroline Barbosa Lima',
    cpf: '482.109.348-55',
    dataNascimento: '2007-06-18',
    telefone: '(11) 99182-4433',
    email: 'yasmin.barbosa@email.com',
    endereco: {
      logradouro: 'Estrada do Pedroso',
      numero: '780',
      complemento: 'Bloco 4 Apto 101',
      bairro: 'Jardim Santo André',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09132-000'
    },
    dataCadastro: '2026-04-10',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Aprendizagem',
    turmaSala: 'Turma Aprendizagem Logística - Tarde',
    periodo: 'Tarde',
    colaboradorIndicouId: 'colab-6',
    colaboradorIndicouNome: 'Marcos Vinícius Santana',
    colaboradorIndicouCargo: 'Agente de Inserção e Vagas no Mercado',
    totalDoacoesRecebidas: 4,
    ultimaDoacaoData: '2026-08-02',
    proximaDoacaoData: '2026-09-02',
    avaliacaoSocial: {
      id: 'aval-4',
      atendidoId: 'atend-4',
      motivoReceberCesta: 'Núcleo familiar de 3 pessoas em área de vulnerabilidade social no Jardim Santo André. Transporte público até o CAMP gera impacto no orçamento familiar.',
      prioridade: 'Moderada',
      rendaPerCapita: 466.66,
      rendaFamiliarTotal: 1400.00,
      quantidadeMembrosFamilia: 3,
      membrosFamilia: [
        { id: 'm-41', nome: 'Valéria Barbosa', parentesco: 'Mãe', idade: 44, ocupacao: 'Caixa de supermercado', renda: 1400 },
        { id: 'm-42', nome: 'Yasmin Caroline (Atendida)', parentesco: 'Filha (Atendida)', idade: 18, ocupacao: 'Jovem Aprendiz', renda: 0 },
        { id: 'm-43', nome: 'Thiago Barbosa', parentesco: 'Irmão', idade: 9, ocupacao: 'Estudante', renda: 0 }
      ],
      beneficiosSociais: ['Vale Transporte Social'],
      tipoMoradia: 'Alugada',
      parecerTecnico: 'Apoio com Cesta Básica Padrão para garantir a sustentabilidade alimentar durante a formação.',
      usuarioCadastroId: 'usr-claudete',
      usuarioCadastroNome: 'Claudete Santos Moreira',
      dataHora: '2026-04-15 11:30'
    }
  },
  {
    id: 'atend-5',
    nomeCompleto: 'Matheus Vinicius de Paula Castro',
    cpf: '450.819.238-60',
    dataNascimento: '2008-12-05',
    telefone: '(11) 95544-3322',
    email: 'matheus.castro@email.com',
    endereco: {
      logradouro: 'Rua Marina',
      numero: '98',
      complemento: 'Sobrado',
      bairro: 'Campestre',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09070-510'
    },
    dataCadastro: '2026-05-20',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Preparatório',
    turmaSala: 'Turma Preparatório 01 - Manhã',
    periodo: 'Manhã',
    colaboradorIndicouId: 'colab-1',
    colaboradorIndicouNome: 'Prof. Roberto Silveira',
    colaboradorIndicouCargo: 'Instrutor de Informática e Cidadania',
    totalDoacoesRecebidas: 3,
    ultimaDoacaoData: '2026-07-15',
    proximaDoacaoData: '2026-08-18', // OVERDUE / VENCIDA
    avaliacaoSocial: {
      id: 'aval-5',
      atendidoId: 'atend-5',
      motivoReceberCesta: 'Mãe solo cuidadora de irmã mais nova com necessidades especiais (espectro autista nível 2). Renda restrita a benefício social. Família necessita de apoio suplementar.',
      prioridade: 'Alta',
      rendaPerCapita: 250.00,
      rendaFamiliarTotal: 750.00,
      quantidadeMembrosFamilia: 3,
      membrosFamilia: [
        { id: 'm-51', nome: 'Regina Castro', parentesco: 'Mãe', idade: 41, ocupacao: 'Cuidadora em tempo integral', renda: 750 },
        { id: 'm-52', nome: 'Matheus Vinicius (Atendido)', parentesco: 'Filho (Atendido)', idade: 17, ocupacao: 'Estudante CAMP', renda: 0 },
        { id: 'm-53', nome: 'Laura Castro', parentesco: 'Irmã', idade: 7, ocupacao: 'Estudante c/ TEA', renda: 0 }
      ],
      beneficiosSociais: ['Bolsa Família', 'BPC'],
      tipoMoradia: 'Alugada',
      parecerTecnico: 'Recomendação de Cesta Nutricional Especial mensal e encaminhamento para a rede de apoio psicopedagógica.',
      usuarioCadastroId: 'usr-eleni',
      usuarioCadastroNome: 'Eleni Maria da Silva',
      dataHora: '2026-05-22 14:10'
    }
  },
  {
    id: 'atend-6',
    nomeCompleto: 'Larissa Manoela de Oliveira Lima',
    cpf: '529.741.008-88',
    dataNascimento: '2008-01-29',
    telefone: '(11) 94002-8922',
    email: 'larissa.lima@email.com',
    endereco: {
      logradouro: 'Rua Carijós',
      numero: '1850',
      complemento: '',
      bairro: 'Vila Alzira',
      cidade: 'Santo André',
      uf: 'SP',
      cep: '09180-000'
    },
    dataCadastro: '2026-06-01',
    status: 'Ativo',
    fotoUrl: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&auto=format&fit=crop&q=80',
    programaParticipante: 'Preparatório',
    turmaSala: 'Turma Preparatório 02 - Tarde',
    periodo: 'Tarde',
    colaboradorIndicouId: 'colab-5',
    colaboradorIndicouNome: 'Rayssa Almeida Pinheiro',
    colaboradorIndicouCargo: 'Psicóloga Institucional',
    totalDoacoesRecebidas: 2,
    ultimaDoacaoData: '2026-08-05',
    proximaDoacaoData: '2026-09-05',
    avaliacaoSocial: {
      id: 'aval-6',
      atendidoId: 'atend-6',
      motivoReceberCesta: 'Família de 4 membros com pai autônomo e mãe desempregada. Perda recente de renda por fechamento de pequeno comércio.',
      prioridade: 'Moderada',
      rendaPerCapita: 350.00,
      rendaFamiliarTotal: 1400.00,
      quantidadeMembrosFamilia: 4,
      membrosFamilia: [
        { id: 'm-61', nome: 'Antonio Lima', parentesco: 'Pai', idade: 52, ocupacao: 'Vendedor autônomo', renda: 1400 },
        { id: 'm-62', nome: 'Sandra Oliveira', parentesco: 'Mãe', idade: 48, ocupacao: 'Do lar', renda: 0 },
        { id: 'm-63', nome: 'Larissa Manoela (Atendida)', parentesco: 'Filha', idade: 18, ocupacao: 'Estudante CAMP', renda: 0 },
        { id: 'm-64', nome: 'Felipe Lima', parentesco: 'Irmão', idade: 13, ocupacao: 'Estudante', renda: 0 }
      ],
      beneficiosSociais: [],
      tipoMoradia: 'Própria',
      parecerTecnico: 'Concessão de Cesta Padrão durante o ciclo preparatório para alívio temporário do orçamento.',
      usuarioCadastroId: 'usr-rayssa',
      usuarioCadastroNome: 'Rayssa Almeida Pinheiro',
      dataHora: '2026-06-03 16:00'
    }
  }
];

export const INITIAL_ACOMPANHAMENTOS: AcompanhamentoRegistro[] = [
  // Aba Eleni
  {
    id: 'acomp-1',
    atendidoId: 'atend-1',
    atendidoNome: 'Gabriel Henrique dos Santos Silva',
    profissionalResponsavel: 'Eleni',
    profissionalCargo: 'Assistente Social (CRESS/SP 45.812)',
    usuarioId: 'usr-eleni',
    usuarioNome: 'Eleni Maria da Silva',
    dataHora: '2026-08-05 14:15',
    tipo: 'Atendimento Presencial',
    titulo: 'Entrevista de Acolhimento Social e Diagnóstico Familiar',
    descricao: 'Realizado acolhimento com a genitora Luciana e o jovem Gabriel. A genitora relata dificuldade em manter as despesas essenciais e a compra de alimentos nutritivos para as crianças menores. Orientada quanto à importância da assiduidade escolar e das oficinas socioeducativas do CAMP. Foi formalizada a solicitação de cesta básica mensal.',
    encaminhamentoPara: 'CRAS Vila Luzita - Atualização CadÚnico',
    atualizacaoSituacaoFamiliar: 'Genitora conseguiu 2 dias semanais de faxina adicional. Renda familiar passou de R$ 750 para R$ 900.',
    documentosAnexos: [INITIAL_DOCUMENTOS[0], INITIAL_DOCUMENTOS[1]],
    imutavel: true,
    tags: ['Acolhimento', 'CadÚnico', 'Insegurança Alimentar']
  },
  {
    id: 'acomp-2',
    atendidoId: 'atend-5',
    atendidoNome: 'Matheus Vinicius de Paula Castro',
    profissionalResponsavel: 'Eleni',
    profissionalCargo: 'Assistente Social (CRESS/SP 45.812)',
    usuarioId: 'usr-eleni',
    usuarioNome: 'Eleni Maria da Silva',
    dataHora: '2026-07-15 11:30',
    tipo: 'Visita Domiciliar',
    titulo: 'Visita Técnica Domiciliar e Averiguação Socioassistencial',
    descricao: 'Realizada visita no endereço informado. Constatada residência em bom estado de higiene, porém com pouca reserva de mantimentos na despensa. A irmã mais nova necessita de dieta rica em proteínas. Alinhada entrega prioritária de Cesta Nutricional Especial.',
    encaminhamentoPara: 'UBS Campestre - Acompanhamento Pediátrico Especializado',
    atualizacaoSituacaoFamiliar: 'Mãe confirmou recebimento do BPC para a filha dependente.',
    documentosAnexos: [],
    imutavel: true,
    tags: ['Visita Domiciliar', 'Cesta Nutricional', 'Saúde']
  },

  // Aba Claudete
  {
    id: 'acomp-3',
    atendidoId: 'atend-2',
    atendidoNome: 'Beatriz Vitória Ferreira Oliveira',
    profissionalResponsavel: 'Claudete',
    profissionalCargo: 'Técnica Social / Orientadora',
    usuarioId: 'usr-claudete',
    usuarioNome: 'Claudete Santos Moreira',
    dataHora: '2026-08-10 10:45',
    tipo: 'Atendimento Presencial',
    titulo: 'Acompanhamento do Desempenho no Programa de Aprendizagem',
    descricao: 'Jovem Beatriz compareceu ao setor de atendimento para alinhamento da rotina profissional na empresa conveniada. Relata que a cesta de alimentos recebida foi fundamental para estabilizar a família enquanto a primeira remuneração é processada. Família demonstrou enorme gratidão ao CAMP.',
    encaminhamentoPara: 'Empresa Parceira - Departamento de Recursos Humanos',
    atualizacaoSituacaoFamiliar: 'Pai em fisioterapia pós-cirúrgica com melhora gradativa.',
    documentosAnexos: [INITIAL_DOCUMENTOS[2]],
    imutavel: true,
    tags: ['Jovem Aprendiz', 'Feedback Empresa', 'Superação']
  },
  {
    id: 'acomp-4',
    atendidoId: 'atend-4',
    atendidoNome: 'Yasmin Caroline Barbosa Lima',
    profissionalResponsavel: 'Claudete',
    profissionalCargo: 'Técnica Social / Orientadora',
    usuarioId: 'usr-claudete',
    usuarioNome: 'Claudete Santos Moreira',
    dataHora: '2026-08-02 15:20',
    tipo: 'Encaminhamento',
    titulo: 'Encaminhamento para Benefício de Tarifa Social e Auxílio Uniforme',
    descricao: 'Emitida declaração de matrícula no CAMP e parecer social para subsidiar o requerimento de gratuidade de transporte escolar junto à EMTU e Prefeitura de Santo André. Realizada entrega da Cesta Básica Padrão referente ao mês de agosto.',
    encaminhamentoPara: 'EMTU / SPTrans - Passe Livre Estudantil',
    atualizacaoSituacaoFamiliar: 'Família sem alterações na composição.',
    documentosAnexos: [],
    imutavel: true,
    tags: ['Transporte', 'Cesta Básica', 'Documentação']
  },

  // Aba Rayssa
  {
    id: 'acomp-5',
    atendidoId: 'atend-3',
    atendidoNome: 'Kauã Leonardo de Souza Ramos',
    profissionalResponsavel: 'Rayssa',
    profissionalCargo: 'Psicóloga Social / Coordenação',
    usuarioId: 'usr-rayssa',
    usuarioNome: 'Rayssa Almeida Pinheiro',
    dataHora: '2026-08-12 16:00',
    tipo: 'Atendimento Remoto',
    titulo: 'Apoio Psicossocial e Fortalecimento de Vínculos Familiares',
    descricao: 'Realizado atendimento de escuta qualificada com Kauã e sua mãe por teleatendimento. A família estava apreensiva quanto à saúde do avô. Foram acolhidos os sentimentos de sobrecarga da mãe e reafirmado o compromisso do CAMP com o suporte contínuo de mantimentos e apoio psicossocial.',
    encaminhamentoPara: 'CREAS Santo André - Centro Especializado de Assistência Social',
    atualizacaoSituacaoFamiliar: 'Processo de BPC do avô continua em fase de perícia médica.',
    documentosAnexos: [INITIAL_DOCUMENTOS[3]],
    imutavel: true,
    tags: ['Escuta Qualificada', 'Vínculos', 'Saúde Mental']
  },
  {
    id: 'acomp-6',
    atendidoId: 'atend-6',
    atendidoNome: 'Larissa Manoela de Oliveira Lima',
    profissionalResponsavel: 'Rayssa',
    profissionalCargo: 'Psicóloga Social / Coordenação',
    usuarioId: 'usr-rayssa',
    usuarioNome: 'Rayssa Almeida Pinheiro',
    dataHora: '2026-08-05 09:30',
    tipo: 'Observacao',
    titulo: 'Registro de Participação nas Oficinas de Inteligência Emocional',
    descricao: 'A atendida Larissa destacou-se pela liderança positiva em sala de aula. Solicitou informações sobre o calendário de entrega das cestas para que a mãe possa se organizar e retirar na portaria do CAMP.',
    encaminhamentoPara: 'Setor de Almoxarifado / Distribuição de Cestas',
    atualizacaoSituacaoFamiliar: 'Sem novas ocorrências relatadas.',
    documentosAnexos: [],
    imutavel: true,
    tags: ['Oficinas', 'Engajamento', 'Orientação']
  }
];

export const INITIAL_DOACOES: DoacaoCesta[] = [
  // Entregas Realizadas
  {
    id: 'doa-1',
    atendidoId: 'atend-1',
    atendidoNome: 'Gabriel Henrique dos Santos Silva',
    atendidoTurma: 'Turma Preparatório 01 - Manhã',
    atendidoPrograma: 'Preparatório',
    dataDoacao: '2026-08-15',
    dataHoraRegistro: '2026-08-15 10:30',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Marcos Vinicius (Almoxarifado)',
    status: 'Entregue',
    observacoes: 'Retirado pela mãe Luciana dos Santos. Apresentado documento com foto e assinado termo de recebimento.',
    reciboCodigo: 'REC-202608-0012',
    prioridadeMomento: 'Alta'
  },
  {
    id: 'doa-2',
    atendidoId: 'atend-2',
    atendidoNome: 'Beatriz Vitória Ferreira Oliveira',
    atendidoTurma: 'Turma Aprendizagem Aux. Adm - Manhã',
    atendidoPrograma: 'Aprendizagem',
    dataDoacao: '2026-08-10',
    dataHoraRegistro: '2026-08-10 11:15',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Claudete Santos Moreira',
    status: 'Entregue',
    observacoes: 'Entregue diretamente à jovem após o expediente de oficinas pedagógicas.',
    reciboCodigo: 'REC-202608-0008',
    prioridadeMomento: 'Moderada'
  },
  {
    id: 'doa-3',
    atendidoId: 'atend-4',
    atendidoNome: 'Yasmin Caroline Barbosa Lima',
    atendidoTurma: 'Turma Aprendizagem Logística - Tarde',
    atendidoPrograma: 'Aprendizagem',
    dataDoacao: '2026-08-02',
    dataHoraRegistro: '2026-08-02 16:45',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Claudete Santos Moreira',
    status: 'Entregue',
    observacoes: 'Cesta entregue pontualmente no início do mês.',
    reciboCodigo: 'REC-202608-0002',
    prioridadeMomento: 'Moderada'
  },
  {
    id: 'doa-4',
    atendidoId: 'atend-6',
    atendidoNome: 'Larissa Manoela de Oliveira Lima',
    atendidoTurma: 'Turma Preparatório 02 - Tarde',
    atendidoPrograma: 'Preparatório',
    dataDoacao: '2026-08-05',
    dataHoraRegistro: '2026-08-05 17:00',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Prof. Roberto Silveira',
    status: 'Entregue',
    observacoes: 'Retirada efetuada pelo pai com comprovante de matrícula.',
    reciboCodigo: 'REC-202608-0005',
    prioridadeMomento: 'Moderada'
  },

  // Próximas Entregas Agendadas (Agosto / Setembro 2026)
  {
    id: 'doa-5',
    atendidoId: 'atend-3',
    atendidoNome: 'Kauã Leonardo de Souza Ramos',
    atendidoTurma: 'Turma Preparatório 02 - Tarde',
    atendidoPrograma: 'Preparatório',
    dataDoacao: '2026-08-28',
    dataHoraRegistro: '2026-08-12 16:30',
    quantidade: 1,
    tipoCestaId: 'cesta-nutri',
    tipoCestaNome: 'Cesta Nutricional Especial (Fortificada)',
    responsavelEntrega: 'Rayssa Almeida Pinheiro',
    status: 'Agendada',
    observacoes: 'Agendada entrega da cesta nutricional com acompanhamento presencial.',
    reciboCodigo: 'REC-202608-0019',
    prioridadeMomento: 'Alta'
  },
  {
    id: 'doa-6',
    atendidoId: 'atend-4',
    atendidoNome: 'Yasmin Caroline Barbosa Lima',
    atendidoTurma: 'Turma Aprendizagem Logística - Tarde',
    atendidoPrograma: 'Aprendizagem',
    dataDoacao: '2026-09-02',
    dataHoraRegistro: '2026-08-15 09:00',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Claudete Santos Moreira',
    status: 'Agendada',
    observacoes: 'Ciclo regular de setembro.',
    reciboCodigo: 'REC-202609-0001',
    prioridadeMomento: 'Moderada'
  },
  {
    id: 'doa-7',
    atendidoId: 'atend-1',
    atendidoNome: 'Gabriel Henrique dos Santos Silva',
    atendidoTurma: 'Turma Preparatório 01 - Manhã',
    atendidoPrograma: 'Preparatório',
    dataDoacao: '2026-09-15',
    dataHoraRegistro: '2026-08-16 14:00',
    quantidade: 1,
    tipoCestaId: 'cesta-padrao',
    tipoCestaNome: 'Cesta Básica Familiar Padrão',
    responsavelEntrega: 'Eleni Maria da Silva',
    status: 'Agendada',
    observacoes: 'Próxima recarga mensal programada.',
    reciboCodigo: 'REC-202609-0014',
    prioridadeMomento: 'Alta'
  },

  // Entrega Atrasada / Vencida (Alerta visual vermelho no Calendário)
  {
    id: 'doa-8',
    atendidoId: 'atend-5',
    atendidoNome: 'Matheus Vinicius de Paula Castro',
    atendidoTurma: 'Turma Preparatório 01 - Manhã',
    atendidoPrograma: 'Preparatório',
    dataDoacao: '2026-08-18', // Venceu dia 18 (hoje é 20)
    dataHoraRegistro: '2026-07-20 10:00',
    quantidade: 1,
    tipoCestaId: 'cesta-nutri',
    tipoCestaNome: 'Cesta Nutricional Especial (Fortificada)',
    responsavelEntrega: 'Eleni Maria da Silva',
    status: 'Atrasada',
    observacoes: 'Família não compareceu na data prevista. Contato telefônico agendado para reagendar retirada.',
    reciboCodigo: 'REC-202608-0015',
    prioridadeMomento: 'Alta'
  }
];

export const INITIAL_LOGS_AUDITORIA: LogAuditoria[] = [
  {
    id: 'log-1',
    usuarioId: 'usr-admin',
    usuarioNome: 'Carlos Eduardo Nogueira',
    usuarioPerfil: 'Administrador',
    dataHora: '2026-08-20 10:05:12',
    modulo: 'Segurança',
    operacao: 'LOGIN',
    tabela: 'seguranca.usuarios',
    registroId: 'usr-admin',
    detalhes: 'Autenticação bem-sucedida via credenciais seguras.',
    ipSimulado: '177.12.89.44'
  },
  {
    id: 'log-2',
    usuarioId: 'usr-eleni',
    usuarioNome: 'Eleni Maria da Silva',
    usuarioPerfil: 'Assistente Social',
    dataHora: '2026-08-20 09:30:45',
    modulo: 'Acompanhamentos',
    operacao: 'CONSULTA',
    tabela: 'atendimento.acompanhamentos',
    registroId: 'atend-1',
    detalhes: 'Consulta ao histórico social e pareceres do atendido Gabriel Henrique.',
    ipSimulado: '177.12.89.45'
  },
  {
    id: 'log-3',
    usuarioId: 'usr-claudete',
    usuarioNome: 'Claudete Santos Moreira',
    usuarioPerfil: 'Assistente Social',
    dataHora: '2026-08-20 08:45:10',
    modulo: 'Doações',
    operacao: 'CRIACAO',
    tabela: 'atendimento.doacoes',
    registroId: 'doa-6',
    detalhes: 'Agendamento de doação de Cesta Básica para Yasmin Caroline em 02/09/2026.',
    ipSimulado: '177.12.89.46'
  },
  {
    id: 'log-4',
    usuarioId: 'usr-rayssa',
    usuarioNome: 'Rayssa Almeida Pinheiro',
    usuarioPerfil: 'Assistente Social',
    dataHora: '2026-08-19 16:20:00',
    modulo: 'Acompanhamentos',
    operacao: 'CRIACAO',
    tabela: 'atendimento.acompanhamentos',
    registroId: 'acomp-5',
    detalhes: 'Inclusão de registro imutável de atendimento psicossocial para Kauã Leonardo.',
    ipSimulado: '177.12.89.47'
  }
];

export const INITIAL_PERFIS: Perfil[] = [
  {
    id: 'perf-admin',
    nome: 'Administrador',
    descricao: 'Acesso irrestrito a todos os módulos, configurações, banco de dados e logs de auditoria.',
    permissoes: {
      atendidos: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      avaliacaoSocial: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      acompanhamentos: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      doacoes: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      relatorios: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      administracao: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      auditoria: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true },
      bancoDados: { visualizar: true, criar: true, editar: true, excluir: true, emitirRelatorios: true }
    }
  },
  {
    id: 'perf-assistente',
    nome: 'Assistente Social',
    descricao: 'Gestão completa do cadastro de atendidos, avaliações socioeconômicas, histórico social e relatórios técnicos.',
    permissoes: {
      atendidos: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      avaliacaoSocial: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      acompanhamentos: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      doacoes: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      relatorios: { visualizar: true, criar: true, editar: false, excluir: false, emitirRelatorios: true },
      administracao: { visualizar: false, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      auditoria: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      bancoDados: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false }
    }
  },
  {
    id: 'perf-coord',
    nome: 'Coordenação',
    descricao: 'Consultas integradas, acompanhamento de turmas, planejamento de doações e emissão de relatórios executivos.',
    permissoes: {
      atendidos: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: true },
      avaliacaoSocial: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: true },
      acompanhamentos: { visualizar: true, criar: true, editar: false, excluir: false, emitirRelatorios: true },
      doacoes: { visualizar: true, criar: true, editar: true, excluir: false, emitirRelatorios: true },
      relatorios: { visualizar: true, criar: true, editar: false, excluir: false, emitirRelatorios: true },
      administracao: { visualizar: false, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      auditoria: { visualizar: false, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      bancoDados: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false }
    }
  },
  {
    id: 'perf-leitura',
    nome: 'Somente Leitura',
    descricao: 'Acesso estrito de visualização de painéis e consultas para auditorias externas e conselhos municipais.',
    permissoes: {
      atendidos: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      avaliacaoSocial: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      acompanhamentos: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      doacoes: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      relatorios: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: true },
      administracao: { visualizar: false, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      auditoria: { visualizar: false, criar: false, editar: false, excluir: false, emitirRelatorios: false },
      bancoDados: { visualizar: true, criar: false, editar: false, excluir: false, emitirRelatorios: false }
    }
  }
];
