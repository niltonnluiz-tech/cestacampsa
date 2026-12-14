export const SQL_SERVER_2022_SCRIPTS = `-- ============================================================================
-- BANCO DE DADOS: SIGECA_CAMPSA (SQL SERVER 2022 COMPATIBLE)
-- ENTIDADE: CAMP SANTO ANDRÉ - Centro de Formação e Apoio Socioeducativo
-- DESCRIÇÃO: Sistema de Gestão e Acompanhamento de Cestas e Avaliação Social
-- ============================================================================

USE master;
GO

IF NOT EXISTS (SELECT * FROM sys.databases WHERE name = 'SIGECA_CAMPSA')
BEGIN
    CREATE DATABASE SIGECA_CAMPSA
    COLLATE Latin1_General_CI_AS;
END
GO

USE SIGECA_CAMPSA;
GO

-- ----------------------------------------------------------------------------
-- 1. CRIAÇÃO DOS SCHEMAS LÓGICOS
-- ----------------------------------------------------------------------------
CREATE SCHEMA seguranca;
GO
CREATE SCHEMA estrutura;
GO
CREATE SCHEMA atendimento;
GO
CREATE SCHEMA auditoria;
GO
CREATE SCHEMA configuracao;
GO

-- ----------------------------------------------------------------------------
-- 2. TABELAS DO MÓDULO DE SEGURANÇA E CONTROLE DE ACESSO (RBAC)
-- ----------------------------------------------------------------------------

-- Tabela: seguranca.perfis
CREATE TABLE seguranca.perfis (
    id_perfil INT IDENTITY(1,1) NOT NULL,
    nome NVARCHAR(50) NOT NULL,
    descricao NVARCHAR(255) NULL,
    ativo BIT NOT NULL DEFAULT 1,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_perfis PRIMARY KEY CLUSTERED (id_perfil),
    CONSTRAINT UQ_perfis_nome UNIQUE (nome)
);
GO

-- Tabela: seguranca.permissoes
CREATE TABLE seguranca.permissoes (
    id_permissao INT IDENTITY(1,1) NOT NULL,
    modulo NVARCHAR(50) NOT NULL,
    chave_permissao NVARCHAR(100) NOT NULL,
    descricao NVARCHAR(255) NULL,
    CONSTRAINT PK_permissoes PRIMARY KEY CLUSTERED (id_permissao),
    CONSTRAINT UQ_permissoes_chave UNIQUE (chave_permissao)
);
GO

-- Tabela: seguranca.perfil_permissoes
CREATE TABLE seguranca.perfil_permissoes (
    id_perfil INT NOT NULL,
    id_permissao INT NOT NULL,
    pode_visualizar BIT NOT NULL DEFAULT 0,
    pode_criar BIT NOT NULL DEFAULT 0,
    pode_editar BIT NOT NULL DEFAULT 0,
    pode_excluir BIT NOT NULL DEFAULT 0,
    pode_emitir_relatorios BIT NOT NULL DEFAULT 0,
    CONSTRAINT PK_perfil_permissoes PRIMARY KEY CLUSTERED (id_perfil, id_permissao),
    CONSTRAINT FK_perfil_permissoes_perfil FOREIGN KEY (id_perfil) REFERENCES seguranca.perfis(id_perfil) ON DELETE CASCADE,
    CONSTRAINT FK_perfil_permissoes_permissao FOREIGN KEY (id_permissao) REFERENCES seguranca.permissoes(id_permissao) ON DELETE CASCADE
);
GO

-- Tabela: seguranca.usuarios
CREATE TABLE seguranca.usuarios (
    id_usuario INT IDENTITY(1,1) NOT NULL,
    id_perfil INT NOT NULL,
    nome NVARCHAR(150) NOT NULL,
    email NVARCHAR(150) NOT NULL,
    senha_hash NVARCHAR(255) NOT NULL,
    cargo NVARCHAR(100) NOT NULL,
    registro_profissional NVARCHAR(50) NULL, -- Ex: CRESS 45.812 / CRP 06/118.420
    avatar_url NVARCHAR(500) NULL,
    ativo BIT NOT NULL DEFAULT 1,
    ultimo_acesso DATETIME2(7) NULL,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    data_atualizacao DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_usuarios PRIMARY KEY CLUSTERED (id_usuario),
    CONSTRAINT UQ_usuarios_email UNIQUE (email),
    CONSTRAINT FK_usuarios_perfil FOREIGN KEY (id_perfil) REFERENCES seguranca.perfis(id_perfil)
);
GO

-- ----------------------------------------------------------------------------
-- 3. TABELAS DE ESTRUTURA INSTITUCIONAL
-- ----------------------------------------------------------------------------

-- Tabela: estrutura.programas
CREATE TABLE estrutura.programas (
    id_programa INT IDENTITY(1,1) NOT NULL,
    nome NVARCHAR(100) NOT NULL, -- Ex: Preparatório, Aprendizagem
    descricao NVARCHAR(500) NULL,
    ativo BIT NOT NULL DEFAULT 1,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_programas PRIMARY KEY CLUSTERED (id_programa),
    CONSTRAINT UQ_programas_nome UNIQUE (nome)
);
GO

-- Tabela: estrutura.turmas
CREATE TABLE estrutura.turmas (
    id_turma INT IDENTITY(1,1) NOT NULL,
    id_programa INT NOT NULL,
    codigo NVARCHAR(50) NOT NULL,
    nome NVARCHAR(150) NOT NULL,
    periodo NVARCHAR(20) NOT NULL, -- Manhã, Tarde, Integral
    sala NVARCHAR(50) NOT NULL,
    capacidade INT NOT NULL DEFAULT 35,
    ano_letivo NVARCHAR(4) NOT NULL DEFAULT '2026',
    ativo BIT NOT NULL DEFAULT 1,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_turmas PRIMARY KEY CLUSTERED (id_turma),
    CONSTRAINT FK_turmas_programa FOREIGN KEY (id_programa) REFERENCES estrutura.programas(id_programa),
    CONSTRAINT CK_turmas_periodo CHECK (periodo IN ('Manhã', 'Tarde', 'Integral'))
);
GO

-- Tabela: estrutura.colaboradores
CREATE TABLE estrutura.colaboradores (
    id_colaborador INT IDENTITY(1,1) NOT NULL,
    id_usuario INT NULL, -- Opcional vínculo com usuário do sistema
    nome NVARCHAR(150) NOT NULL,
    cargo NVARCHAR(100) NOT NULL,
    setor NVARCHAR(100) NOT NULL,
    email NVARCHAR(150) NULL,
    telefone NVARCHAR(20) NULL,
    ativo BIT NOT NULL DEFAULT 1,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_colaboradores PRIMARY KEY CLUSTERED (id_colaborador),
    CONSTRAINT FK_colaboradores_usuario FOREIGN KEY (id_usuario) REFERENCES seguranca.usuarios(id_usuario)
);
GO

-- Tabela: estrutura.tipos_cestas
CREATE TABLE estrutura.tipos_cestas (
    id_tipo_cesta INT IDENTITY(1,1) NOT NULL,
    nome NVARCHAR(100) NOT NULL,
    descricao NVARCHAR(500) NULL,
    itens_resumo NVARCHAR(1000) NOT NULL,
    peso_kg DECIMAL(5,2) NOT NULL DEFAULT 20.00,
    ativo BIT NOT NULL DEFAULT 1,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    CONSTRAINT PK_tipos_cestas PRIMARY KEY CLUSTERED (id_tipo_cesta),
    CONSTRAINT UQ_tipos_cestas_nome UNIQUE (nome)
);
GO

-- ----------------------------------------------------------------------------
-- 4. TABELAS DE ATENDIDOS E AVALIAÇÃO SOCIAL (MÓDULOS 1 E 2)
-- ----------------------------------------------------------------------------

-- Tabela: atendimento.atendidos
CREATE TABLE atendimento.atendidos (
    id_atendido INT IDENTITY(1,1) NOT NULL,
    id_turma INT NOT NULL,
    id_colaborador_indicou INT NOT NULL, -- Colaborador que indicou
    nome_completo NVARCHAR(200) NOT NULL,
    cpf VARCHAR(14) NOT NULL,
    data_nascimento DATE NOT NULL,
    telefone VARCHAR(20) NOT NULL,
    email NVARCHAR(150) NULL,
    
    -- Endereço Completo
    logradouro NVARCHAR(200) NOT NULL,
    numero NVARCHAR(20) NOT NULL,
    complemento NVARCHAR(100) NULL,
    bairro NVARCHAR(100) NOT NULL,
    cidade NVARCHAR(100) NOT NULL DEFAULT 'Santo André',
    uf CHAR(2) NOT NULL DEFAULT 'SP',
    cep VARCHAR(9) NOT NULL,
    
    status NVARCHAR(30) NOT NULL DEFAULT 'Ativo',
    foto_url NVARCHAR(500) NULL,
    data_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    data_atualizacao DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    
    CONSTRAINT PK_atendidos PRIMARY KEY CLUSTERED (id_atendido),
    CONSTRAINT UQ_atendidos_cpf UNIQUE (cpf),
    CONSTRAINT FK_atendidos_turma FOREIGN KEY (id_turma) REFERENCES estrutura.turmas(id_turma),
    CONSTRAINT FK_atendidos_colaborador FOREIGN KEY (id_colaborador_indicou) REFERENCES estrutura.colaboradores(id_colaborador),
    CONSTRAINT CK_atendidos_status CHECK (status IN ('Ativo', 'Em Análise', 'Desligado', 'Suspenso'))
);
GO

-- Tabela: atendimento.avaliacoes_sociais
CREATE TABLE atendimento.avaliacoes_sociais (
    id_avaliacao INT IDENTITY(1,1) NOT NULL,
    id_atendido INT NOT NULL,
    id_usuario_cadastro INT NOT NULL, -- Usuário que registrou a avaliação
    motivo_receber_cesta NVARCHAR(MAX) NOT NULL,
    prioridade NVARCHAR(20) NOT NULL DEFAULT 'Moderada', -- Moderada / Alta
    renda_per_capita DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    renda_familiar_total DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    quantidade_membros INT NOT NULL DEFAULT 1,
    tipo_moradia NVARCHAR(50) NOT NULL DEFAULT 'Alugada',
    beneficios_sociais NVARCHAR(255) NULL, -- Ex: 'Bolsa Família, BPC'
    parecer_tecnico NVARCHAR(MAX) NULL,
    data_hora_cadastro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    data_ultima_revisao DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    
    CONSTRAINT PK_avaliacoes_sociais PRIMARY KEY CLUSTERED (id_avaliacao),
    CONSTRAINT FK_avaliacoes_atendido FOREIGN KEY (id_atendido) REFERENCES atendimento.atendidos(id_atendido) ON DELETE CASCADE,
    CONSTRAINT FK_avaliacoes_usuario FOREIGN KEY (id_usuario_cadastro) REFERENCES seguranca.usuarios(id_usuario),
    CONSTRAINT CK_avaliacoes_prioridade CHECK (prioridade IN ('Moderada', 'Alta'))
);
GO

-- Tabela: atendimento.membros_familia
CREATE TABLE atendimento.membros_familia (
    id_membro INT IDENTITY(1,1) NOT NULL,
    id_avaliacao INT NOT NULL,
    nome NVARCHAR(150) NOT NULL,
    parentesco NVARCHAR(50) NOT NULL,
    idade INT NOT NULL,
    ocupacao NVARCHAR(100) NULL,
    renda DECIMAL(10,2) NOT NULL DEFAULT 0.00,
    CONSTRAINT PK_membros_familia PRIMARY KEY CLUSTERED (id_membro),
    CONSTRAINT FK_membros_avaliacao FOREIGN KEY (id_avaliacao) REFERENCES atendimento.avaliacoes_sociais(id_avaliacao) ON DELETE CASCADE
);
GO

-- ----------------------------------------------------------------------------
-- 5. TABELAS DE ACOMPANHAMENTO SOCIAL E IMUTABILIDADE (MÓDULO 3)
-- ----------------------------------------------------------------------------

-- Tabela: atendimento.acompanhamentos
CREATE TABLE atendimento.acompanhamentos (
    id_acompanhamento BIGINT IDENTITY(1,1) NOT NULL,
    id_atendido INT NOT NULL,
    id_usuario INT NOT NULL, -- Usuário responsável pelo registro (Eleni, Claudete, Rayssa, etc)
    profissional_aba NVARCHAR(50) NOT NULL, -- Ex: 'Eleni', 'Claudete', 'Rayssa'
    tipo NVARCHAR(50) NOT NULL, -- 'Observacao', 'Atendimento Presencial', 'Encaminhamento', etc.
    titulo NVARCHAR(200) NOT NULL,
    descricao NVARCHAR(MAX) NOT NULL,
    encaminhamento_para NVARCHAR(255) NULL,
    atualizacao_familiar NVARCHAR(MAX) NULL,
    tags NVARCHAR(255) NULL,
    imutavel BIT NOT NULL DEFAULT 1,
    data_hora DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    
    CONSTRAINT PK_acompanhamentos PRIMARY KEY CLUSTERED (id_acompanhamento),
    CONSTRAINT FK_acompanhamentos_atendido FOREIGN KEY (id_atendido) REFERENCES atendimento.atendidos(id_atendido),
    CONSTRAINT FK_acompanhamentos_usuario FOREIGN KEY (id_usuario) REFERENCES seguranca.usuarios(id_usuario)
);
GO

-- Tabela: atendimento.documentos
CREATE TABLE atendimento.documentos (
    id_documento BIGINT IDENTITY(1,1) NOT NULL,
    id_atendido INT NOT NULL,
    id_acompanhamento BIGINT NULL,
    id_usuario_upload INT NOT NULL,
    nome_arquivo NVARCHAR(255) NOT NULL,
    tipo_documento NVARCHAR(100) NOT NULL,
    tamanho_kb INT NOT NULL,
    hash_sha256 VARCHAR(64) NULL,
    url_armazenamento NVARCHAR(500) NOT NULL,
    data_upload DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    
    CONSTRAINT PK_documentos PRIMARY KEY CLUSTERED (id_documento),
    CONSTRAINT FK_documentos_atendido FOREIGN KEY (id_atendido) REFERENCES atendimento.atendidos(id_atendido),
    CONSTRAINT FK_documentos_acompanhamento FOREIGN KEY (id_acompanhamento) REFERENCES atendimento.acompanhamentos(id_acompanhamento),
    CONSTRAINT FK_documentos_usuario FOREIGN KEY (id_usuario_upload) REFERENCES seguranca.usuarios(id_usuario)
);
GO

-- ----------------------------------------------------------------------------
-- 6. TABELAS DE DOAÇÕES E CALENDÁRIO (MÓDULO 4)
-- ----------------------------------------------------------------------------

-- Tabela: atendimento.doacoes
CREATE TABLE atendimento.doacoes (
    id_doacao BIGINT IDENTITY(1,1) NOT NULL,
    id_atendido INT NOT NULL,
    id_tipo_cesta INT NOT NULL,
    id_usuario_registro INT NOT NULL,
    recibo_codigo NVARCHAR(50) NOT NULL,
    data_doacao DATE NOT NULL,
    quantidade INT NOT NULL DEFAULT 1,
    responsavel_entrega NVARCHAR(150) NOT NULL,
    status NVARCHAR(30) NOT NULL DEFAULT 'Entregue', -- Entregue, Pendente, Agendada, Atrasada, Cancelada
    prioridade_momento NVARCHAR(20) NOT NULL DEFAULT 'Moderada',
    observacoes NVARCHAR(MAX) NULL,
    data_hora_registro DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    
    CONSTRAINT PK_doacoes PRIMARY KEY CLUSTERED (id_doacao),
    CONSTRAINT UQ_doacoes_recibo UNIQUE (recibo_codigo),
    CONSTRAINT FK_doacoes_atendido FOREIGN KEY (id_atendido) REFERENCES atendimento.atendidos(id_atendido),
    CONSTRAINT FK_doacoes_tipo_cesta FOREIGN KEY (id_tipo_cesta) REFERENCES estrutura.tipos_cestas(id_tipo_cesta),
    CONSTRAINT FK_doacoes_usuario FOREIGN KEY (id_usuario_registro) REFERENCES seguranca.usuarios(id_usuario),
    CONSTRAINT CK_doacoes_status CHECK (status IN ('Entregue', 'Pendente', 'Agendada', 'Atrasada', 'Cancelada'))
);
GO

-- ----------------------------------------------------------------------------
-- 7. TABELAS DE AUDITORIA E LOGS (MÓDULO 7 - LGPD)
-- ----------------------------------------------------------------------------

-- Tabela: auditoria.logs_auditoria
CREATE TABLE auditoria.logs_auditoria (
    id_log BIGINT IDENTITY(1,1) NOT NULL,
    id_usuario INT NOT NULL,
    usuario_nome NVARCHAR(150) NOT NULL,
    usuario_perfil NVARCHAR(50) NOT NULL,
    data_hora DATETIME2(7) NOT NULL DEFAULT SYSDATETIME(),
    modulo NVARCHAR(50) NOT NULL,
    operacao NVARCHAR(30) NOT NULL, -- CRIACAO, EDICAO, EXCLUSAO, CONSULTA, RELATORIO_PDF, LOGIN
    tabela NVARCHAR(100) NOT NULL,
    registro_id NVARCHAR(50) NOT NULL,
    detalhes NVARCHAR(MAX) NOT NULL,
    ip_origem VARCHAR(45) NULL,
    
    CONSTRAINT PK_logs_auditoria PRIMARY KEY CLUSTERED (id_log)
);
GO

-- ----------------------------------------------------------------------------
-- 8. ÍNDICES DE PERFORMANCE
-- ----------------------------------------------------------------------------
CREATE NONCLUSTERED INDEX IX_atendidos_cpf ON atendimento.atendidos(cpf);
CREATE NONCLUSTERED INDEX IX_atendidos_nome ON atendimento.atendidos(nome_completo);
CREATE NONCLUSTERED INDEX IX_atendidos_turma ON atendimento.atendidos(id_turma);
CREATE NONCLUSTERED INDEX IX_doacoes_data ON atendimento.doacoes(data_doacao, status);
CREATE NONCLUSTERED INDEX IX_doacoes_atendido ON atendimento.doacoes(id_atendido);
CREATE NONCLUSTERED INDEX IX_acompanhamentos_atendido ON atendimento.acompanhamentos(id_atendido, data_hora DESC);
CREATE NONCLUSTERED INDEX IX_acompanhamentos_profissional ON atendimento.acompanhamentos(profissional_aba);
CREATE NONCLUSTERED INDEX IX_logs_data ON auditoria.logs_auditoria(data_hora DESC);
GO

-- ----------------------------------------------------------------------------
-- 9. VIEWS ANALÍTICAS
-- ----------------------------------------------------------------------------

-- View: vw_DashboardIndicadores
CREATE OR ALTER VIEW atendimento.vw_DashboardIndicadores AS
SELECT
    COUNT(DISTINCT a.id_atendido) AS total_atendidos_ativos,
    ISNULL(SUM(CASE WHEN d.status = 'Entregue' THEN d.quantidade ELSE 0 END), 0) AS total_cestas_entregues,
    COUNT(DISTINCT CASE WHEN av.prioridade = 'Alta' THEN a.id_atendido END) AS total_casos_altos,
    COUNT(DISTINCT CASE WHEN av.prioridade = 'Moderada' THEN a.id_atendido END) AS total_casos_moderados,
    AVG(ISNULL(av.renda_per_capita, 0)) AS media_renda_per_capita,
    COUNT(DISTINCT CASE WHEN d.status = 'Agendada' AND d.data_doacao >= CAST(GETDATE() AS DATE) THEN d.id_doacao END) AS proximas_entregas,
    COUNT(DISTINCT CASE WHEN d.status = 'Atrasada' OR (d.status = 'Pendente' AND d.data_doacao < CAST(GETDATE() AS DATE)) THEN d.id_doacao END) AS entregas_vencidas
FROM atendimento.atendidos a
LEFT JOIN atendimento.avaliacoes_sociais av ON a.id_atendido = av.id_atendido
LEFT JOIN atendimento.doacoes d ON a.id_atendido = d.id_atendido
WHERE a.status = 'Ativo';
GO

-- View: vw_AtendidosHistoricoCompleto
CREATE OR ALTER VIEW atendimento.vw_AtendidosHistoricoCompleto AS
SELECT 
    a.id_atendido,
    a.nome_completo,
    a.cpf,
    a.telefone,
    a.email,
    p.nome AS programa_nome,
    t.nome AS turma_nome,
    t.periodo AS turno,
    c.nome AS colaborador_indicou,
    av.prioridade,
    av.renda_per_capita,
    av.renda_familiar_total,
    av.quantidade_membros,
    av.motivo_receber_cesta,
    a.status,
    COUNT(DISTINCT d.id_doacao) AS total_doacoes,
    MAX(d.data_doacao) AS ultima_doacao
FROM atendimento.atendidos a
INNER JOIN estrutura.turmas t ON a.id_turma = t.id_turma
INNER JOIN estrutura.programas p ON t.id_programa = p.id_programa
INNER JOIN estrutura.colaboradores c ON a.id_colaborador_indicou = c.id_colaborador
LEFT JOIN atendimento.avaliacoes_sociais av ON a.id_atendido = av.id_atendido
LEFT JOIN atendimento.doacoes d ON a.id_atendido = d.id_atendido AND d.status = 'Entregue'
GROUP BY 
    a.id_atendido, a.nome_completo, a.cpf, a.telefone, a.email,
    p.nome, t.nome, t.periodo, c.nome, av.prioridade, av.renda_per_capita,
    av.renda_familiar_total, av.quantidade_membros, av.motivo_receber_cesta, a.status;
GO

-- ----------------------------------------------------------------------------
-- 10. STORED PROCEDURES
-- ----------------------------------------------------------------------------

-- Procedure: sp_RegistrarDoacaoCesta
CREATE OR ALTER PROCEDURE atendimento.sp_RegistrarDoacaoCesta
    @IdAtendido INT,
    @IdTipoCesta INT,
    @IdUsuarioRegistro INT,
    @DataDoacao DATE,
    @Quantidade INT,
    @ResponsavelEntrega NVARCHAR(150),
    @Status NVARCHAR(30),
    @Observacoes NVARCHAR(MAX),
    @NovoReciboCodigo NVARCHAR(50) OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        BEGIN TRANSACTION;
        
        DECLARE @YearMonth VARCHAR(6) = FORMAT(GETDATE(), 'yyyyMM');
        DECLARE @RandomSeq INT = FLOOR(RAND()*(9999-1000+1))+1000;
        SET @NovoReciboCodigo = 'REC-' + @YearMonth + '-' + CAST(@RandomSeq AS VARCHAR(10));
        
        DECLARE @PrioridadeAtual NVARCHAR(20) = 'Moderada';
        SELECT TOP 1 @PrioridadeAtual = prioridade FROM atendimento.avaliacoes_sociais WHERE id_atendido = @IdAtendido;

        INSERT INTO atendimento.doacoes (
            id_atendido, id_tipo_cesta, id_usuario_registro, recibo_codigo,
            data_doacao, quantidade, responsavel_entrega, status, prioridade_momento, observacoes
        ) VALUES (
            @IdAtendido, @IdTipoCesta, @IdUsuarioRegistro, @NovoReciboCodigo,
            @DataDoacao, @Quantidade, @ResponsavelEntrega, @Status, @PrioridadeAtual, @Observacoes
        );

        -- Inserir log de auditoria
        INSERT INTO auditoria.logs_auditoria (
            id_usuario, usuario_nome, usuario_perfil, modulo, operacao, tabela, registro_id, detalhes
        )
        SELECT 
            u.id_usuario, u.nome, p.nome, 'Doações', 'CRIACAO', 'atendimento.doacoes', @NovoReciboCodigo,
            'Doação de ' + CAST(@Quantidade AS VARCHAR(5)) + ' cesta(s) registrada para atendido ID: ' + CAST(@IdAtendido AS VARCHAR(10))
        FROM seguranca.usuarios u
        INNER JOIN seguranca.perfis p ON u.id_perfil = p.id_perfil
        WHERE u.id_usuario = @IdUsuarioRegistro;

        COMMIT TRANSACTION;
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK TRANSACTION;
        THROW;
    END CATCH
END;
GO

-- ----------------------------------------------------------------------------
-- 11. TRIGGERS DE SEGURANÇA E IMUTABILIDADE
-- ----------------------------------------------------------------------------

-- Trigger: trg_ImutabilidadeAcompanhamentos (Garante que registros sociais NUNCA sejam apagados)
CREATE OR ALTER TRIGGER atendimento.trg_ImutabilidadeAcompanhamentos
ON atendimento.acompanhamentos
INSTEAD OF DELETE, UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    RAISERROR ('VIOLAÇÃO DE AUDITORIA SOCIAL: Os registros de acompanhamento do CAMP Santo André são imutáveis e não podem ser alterados ou apagados definitivamente.', 16, 1);
    ROLLBACK TRANSACTION;
END;
GO
`;

export const DOTNET_8_ARCHITECTURE_GUIDE = `# ARQUITETURA BACKEND .NET 8 WEB API - CAMP SANTO ANDRÉ

## 1. Visão Geral da Solução
A solução backend foi projetada seguindo **Clean Architecture (Onion Architecture)**, **Domain-Driven Design (DDD)** e princípios **SOLID**, integrada ao **Entity Framework Core 8** com SQL Server 2022.

\`\`\`
CampSantoAndre.Sigeca/
├── src/
│   ├── Core/
│   │   ├── Domain/                 # Entidades, Enums, Interfaces de Repositório, Validações
│   │   └── Application/            # Casos de Uso, DTOs, MediatR Handlers, Mappers (AutoMapper)
│   ├── Infrastructure/
│   │   ├── Data/                   # DbContext (SqlServer), Migrations, Repositórios, UnitOfWork
│   │   ├── Identity/               # Autenticação JWT, Claims, Políticas RBAC
│   │   ├── Reports/                # Geração de PDF via QuestPDF / iText7
│   │   └── Logging/                # Serilog integrado ao SQL Server e Auditoria LGPD
│   └── Presentation/
│       └── WebApi/                 # Controllers, Middlewares, Filtros de Exceção, Swagger/OpenAPI
└── tests/
    ├── Domain.UnitTests/
    └── WebApi.IntegrationTests/
\`\`\`

## 2. Configuração de Injeção de Dependência (Program.cs)
\`\`\`csharp
var builder = WebApplication.CreateBuilder(args);

// 1. Banco de Dados SQL Server
builder.Services.AddDbContext<SigecaDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection"),
        sqlOptions => sqlOptions.EnableRetryOnFailure(5, TimeSpan.FromSeconds(10), null)));

// 2. Autenticação JWT e RBAC
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["Jwt:Key"]))
        };
    });

// 3. Políticas de Autorização por Perfil
builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("AdminOnly", policy => policy.RequireRole("Administrador"));
    options.AddPolicy("SocialStaff", policy => policy.RequireRole("Administrador", "Assistente Social"));
    options.AddPolicy("Coordination", policy => policy.RequireRole("Administrador", "Assistente Social", "Coordenação"));
});

// 4. MediatR, FluentValidation e AutoMapper
builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(ApplicationAssembly).Assembly));
builder.Services.AddValidatorsFromAssembly(typeof(ApplicationAssembly).Assembly);

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();
app.Run();
\`\`\`
`;

export const USER_MANUAL_GUIDE = `# MANUAL DO USUÁRIO - SIGECA CAMP SANTO ANDRÉ

## 1. Introdução
O **SIGECA** (Sistema Integrado de Gestão e Acompanhamento) é a ferramenta oficial da entidade **CAMP Santo André** para acompanhamento da vulnerabilidade socioeconômica de jovens e distribuição justa e transparente de cestas de alimentos.

---

## 2. Módulo 1 - Cadastro de Atendidos
1. Clique em **"Atendidos"** no menu lateral.
2. Clique no botão azul **"+ Novo Atendido"**.
3. Preencha os **Dados Pessoais**:
   - Nome Completo, CPF válido, Data de Nascimento, Telefone, E-mail e Endereço no Grande ABC.
4. Preencha os **Dados Educacionais**:
   - Selecione o **Programa**: *Preparatório* ou *Aprendizagem*.
   - Selecione a **Turma / Sala** e o **Período** (*Manhã* ou *Tarde*).
5. Selecione o **Colaborador que Indicou** (Professores, Orientadores, Psicólogos ou Assistentes).
6. Clique em **"Salvar Cadastro"**.

---

## 3. Módulo 2 - Avaliação Social e Renda Per Capita
1. Na lista de atendidos, clique em **"Avaliação Social"** no cartão ou na linha do jovem.
2. Informe o **Motivo para Receber a Cesta** detalhando a situação sociofamiliar.
3. Adicione os membros da família e suas respectivas rendas no calculador. O sistema calcula a **Renda Per Capita em Reais (R$)** automaticamente.
4. Defina a **Prioridade Social**:
   - **Alta**: Extrema vulnerabilidade (Renda < R$ 300,00 ou desemprego severo).
   - **Moderada**: Vulnerabilidade temporária ou despesas de saúde elevadas.
5. O sistema registra automaticamente a **data, hora e nome do profissional autenticado**.

---

## 4. Módulo 3 - Acompanhamento Social (Abas Dedicadas)
1. Acesse o menu **"Acompanhamento"**.
2. Cada profissional tem sua aba dedicada no topo:
   - **Aba Eleni** (Assistente Social)
   - **Aba Claudete** (Técnica Social)
   - **Aba Rayssa** (Psicóloga Institucional)
   - *Novos profissionais aparecem automaticamente conforme forem cadastrados.*
3. Clique em **"+ Novo Registro Social"** para adicionar:
   - Observações, Atendimentos Presenciais/Remotos, Encaminhamentos (CRAS, CREAS, UBS), Atualizações da Família e Anexo de Documentos.
4. **Regra de Segurança**: Nenhum registro pode ser excluído definitivamente. O histórico social é permanente e auditado.

---

## 5. Módulo 4 - Controle de Doações e Calendário
1. Acesse **"Doações & Calendário"**.
2. Alterne entre as visualizações:
   - **Mensal**: Visão de grade com cores (*Verde: Entregue*, *Laranja: Agendada*, *Vermelho: Atrasada*).
   - **Semanal** e **Diária**: Lista de atendimentos agendados por dia.
3. Para registrar uma entrega:
   - Clique em **"+ Registrar Doação"**, selecione o jovem, tipo da cesta e responsável pela entrega.
   - O sistema gera automaticamente um **código de recibo oficial** (ex: *REC-202608-0012*).

---

## 6. Módulo 6 - Emissão de Relatórios em PDF
1. Acesse **"Relatórios"**.
2. Escolha entre os 8 modelos disponíveis:
   - Lista Geral de Atendidos, Ficha Individual (Dossiê), Doações por Período, Acompanhamentos por Profissional, e Dashboard Executivo.
3. Clique em **"Gerar PDF Oficial"**. O documento será baixado instantaneamente com cabeçalho oficial do CAMP Santo André, paginação e carimbo técnico.
`;

export const DEPLOYMENT_PLAN = `# PLANO DE IMPLANTAÇÃO E PRODUÇÃO - CAMP SANTO ANDRÉ

## 1. Fases da Implantação
- **Fase 1 (Semana 1)**: Provisionamento de Infraestrutura (Banco SQL Server 2022, Servidores Cloud Run / Azure App Service, Certificados SSL e DNS).
- **Fase 2 (Semana 2)**: Execução de Migrations e Carga Inicial dos Dados de Colaboradores, Turmas e Atendidos ativos.
- **Fase 3 (Semana 3)**: Treinamento da Equipe Psicossocial (Eleni, Claudete, Rayssa) e Diretoria Administrativa.
- **Fase 4 (Semana 4)**: Operação Assistida (Go-Live) e Auditoria de Segurança LGPD.

## 2. Política de Backup e Segurança LGPD
- **Backups Diários Automatizados**: Retenção de 30 dias com replicação geográfica.
- **Criptografia em Trânsito e Repouso**: TLS 1.3 e Transparent Data Encryption (TDE).
- **Trilha de Auditoria**: Registro imutável de todas as consultas e exportações de relatórios para conformidade com a Lei Geral de Proteção de Dados.
`;
