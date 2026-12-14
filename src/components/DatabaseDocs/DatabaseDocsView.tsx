import React, { useState } from 'react';
import { 
  Database, 
  Code2, 
  Copy, 
  Check, 
  Server, 
  Layers, 
  ShieldCheck, 
  FileCode, 
  Download,
  Terminal,
  Cpu,
  BookOpen
} from 'lucide-react';
import { SQL_SERVER_2022_SCRIPTS, DOTNET_8_ARCHITECTURE_GUIDE, USER_MANUAL_GUIDE, DEPLOYMENT_PLAN } from '../../services/sqlScripts';

export const DatabaseDocsView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'der' | 'sql' | 'dotnet' | 'manual'>('der');
  const [copiedSql, setCopiedSql] = useState(false);
  const [copiedDotnet, setCopiedDotnet] = useState(false);

  const handleCopySql = () => {
    navigator.clipboard.writeText(SQL_SERVER_2022_SCRIPTS);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 3000);
  };

  const handleCopyDotnet = () => {
    navigator.clipboard.writeText(DOTNET_8_ARCHITECTURE_GUIDE);
    setCopiedDotnet(true);
    setTimeout(() => setCopiedDotnet(false), 3000);
  };

  const handleDownloadSql = () => {
    const blob = new Blob([SQL_SERVER_2022_SCRIPTS], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CAMP_SantoAndre_SIGECA_Database_SQLServer2022.sql';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Database className="w-6 h-6 text-blue-900" />
            <h2 className="text-xl font-black text-slate-900 font-display">
              Arquitetura de Banco de Dados Relacional & .NET 8 Web API
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            DER completo, scripts DDL/DML para SQL Server 2022, triggers de imutabilidade e guia do backend em C# .NET 8.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadSql}
            className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl text-xs font-bold transition-all shadow-xs flex items-center gap-1.5"
          >
            <Download className="w-4 h-4" />
            <span>Baixar Script .SQL</span>
          </button>
        </div>
      </div>

      {/* Sub-Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-2">
          {[
            { id: 'der', label: 'Diagrama Entidade-Relacionamento (DER)', icon: Layers },
            { id: 'sql', label: 'Scripts DDL/DML (SQL Server 2022)', icon: Terminal },
            { id: 'dotnet', label: 'Backend .NET 8 Web API (Clean Architecture)', icon: Server },
            { id: 'manual', label: 'Manual de Instalação & Homologação', icon: BookOpen }
          ].map(tab => {
            const Icon = tab.icon;
            const isActive = activeSubTab === tab.id;

            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB: DER */}
      {activeSubTab === 'der' && (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">
              Modelo de Dados Relacional - Schemas e Tabelas Principais
            </h3>
            <p className="text-xs text-slate-600">
              O banco de dados foi estruturado em schemas relacionais estritos (<code className="text-blue-700 font-mono">seguranca</code>, <code className="text-blue-700 font-mono">academico</code>, <code className="text-blue-700 font-mono">atendimento</code>, <code className="text-blue-700 font-mono">doacoes</code>, <code className="text-blue-700 font-mono">auditoria</code>) para garantir a integridade referencial, desempenho e conformidade com a LGPD.
            </p>

            {/* Grid of Tables Visualizer */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
              
              {/* Table 1: Atendidos */}
              <div className="p-4 rounded-xl border-2 border-blue-200 bg-blue-50/30 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-blue-200">
                  <span className="font-black text-blue-950 font-mono">atendimento.Atendidos</span>
                  <span className="text-[10px] bg-blue-200 text-blue-900 px-1.5 py-0.5 rounded font-bold">Tabela Mãe</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-blue-700">PK</strong> Id UNIQUEIDENTIFIER</p>
                  <p>NomeCompleto VARCHAR(200)</p>
                  <p><strong className="text-amber-700">UQ</strong> CPF CHAR(11)</p>
                  <p>DataNascimento DATE</p>
                  <p>Telefone VARCHAR(20)</p>
                  <p>ProgramaParticipante VARCHAR(50)</p>
                  <p><strong className="text-emerald-700">FK</strong> TurmaSalaId INT</p>
                  <p><strong className="text-emerald-700">FK</strong> ColaboradorIndicouId INT</p>
                  <p>Status VARCHAR(30)</p>
                </div>
              </div>

              {/* Table 2: AvaliacoesSociais */}
              <div className="p-4 rounded-xl border-2 border-amber-200 bg-amber-50/30 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-amber-200">
                  <span className="font-black text-amber-950 font-mono">atendimento.AvaliacoesSociais</span>
                  <span className="text-[10px] bg-amber-200 text-amber-900 px-1.5 py-0.5 rounded font-bold">1 : 1</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-amber-700">PK/FK</strong> AtendidoId UNIQUEIDENTIFIER</p>
                  <p>MotivoReceberCesta NVARCHAR(MAX)</p>
                  <p>Prioridade VARCHAR(20) [Moderada/Alta]</p>
                  <p>RendaPerCapita DECIMAL(18,2)</p>
                  <p>RendaFamiliarTotal DECIMAL(18,2)</p>
                  <p>QuantidadeMembrosFamilia INT</p>
                  <p>TipoMoradia VARCHAR(50)</p>
                  <p><strong className="text-emerald-700">FK</strong> UsuarioCadastroId INT</p>
                  <p>DataHoraCadastro DATETIME2</p>
                </div>
              </div>

              {/* Table 3: Acompanhamentos (Imutável) */}
              <div className="p-4 rounded-xl border-2 border-purple-200 bg-purple-50/30 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-purple-200">
                  <span className="font-black text-purple-950 font-mono">atendimento.Acompanhamentos</span>
                  <span className="text-[10px] bg-purple-200 text-purple-900 px-1.5 py-0.5 rounded font-bold">1 : N (Imutável)</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-purple-700">PK</strong> Id BIGINT IDENTITY</p>
                  <p><strong className="text-emerald-700">FK</strong> AtendidoId UNIQUEIDENTIFIER</p>
                  <p>ProfissionalAba VARCHAR(50) [Eleni/Claudete/Rayssa]</p>
                  <p>TipoAcompanhamento VARCHAR(50)</p>
                  <p>Titulo VARCHAR(200)</p>
                  <p>Descricao NVARCHAR(MAX)</p>
                  <p>Encaminhamento VARCHAR(200)</p>
                  <p>DataHoraRegistro DATETIME2</p>
                  <p><strong className="text-emerald-700">FK</strong> UsuarioId INT</p>
                </div>
              </div>

              {/* Table 4: DistribuicoesCestas */}
              <div className="p-4 rounded-xl border-2 border-emerald-200 bg-emerald-50/30 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-emerald-200">
                  <span className="font-black text-emerald-950 font-mono">doacoes.DistribuicoesCestas</span>
                  <span className="text-[10px] bg-emerald-200 text-emerald-900 px-1.5 py-0.5 rounded font-bold">1 : N</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-emerald-700">PK</strong> Id BIGINT IDENTITY</p>
                  <p><strong className="text-emerald-700">FK</strong> AtendidoId UNIQUEIDENTIFIER</p>
                  <p><strong className="text-emerald-700">FK</strong> TipoCestaId INT</p>
                  <p>DataDoacao DATE</p>
                  <p>ReciboCodigo VARCHAR(50) UNIQUE</p>
                  <p>Status VARCHAR(20) [Entregue/Agendada/Atrasada]</p>
                  <p>ResponsavelEntrega VARCHAR(150)</p>
                  <p>DataHoraRegistro DATETIME2</p>
                </div>
              </div>

              {/* Table 5: Usuarios & Perfis */}
              <div className="p-4 rounded-xl border-2 border-slate-300 bg-slate-50 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-slate-200">
                  <span className="font-black text-slate-900 font-mono">seguranca.Usuarios</span>
                  <span className="text-[10px] bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded font-bold">RBAC</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-slate-900">PK</strong> Id INT IDENTITY</p>
                  <p>Nome VARCHAR(150)</p>
                  <p>Email VARCHAR(150) UNIQUE</p>
                  <p>SenhaHash VARCHAR(256)</p>
                  <p><strong className="text-emerald-700">FK</strong> PerfilId INT</p>
                  <p>Ativo BIT</p>
                  <p>UltimoAcesso DATETIME2</p>
                </div>
              </div>

              {/* Table 6: LogAuditoria */}
              <div className="p-4 rounded-xl border-2 border-red-200 bg-red-50/30 space-y-2 text-xs">
                <div className="flex items-center justify-between pb-1 border-b border-red-200">
                  <span className="font-black text-red-950 font-mono">auditoria.LogAuditoria</span>
                  <span className="text-[10px] bg-red-200 text-red-900 px-1.5 py-0.5 rounded font-bold">LGPD Compliance</span>
                </div>
                <div className="font-mono text-[11px] text-slate-700 space-y-1">
                  <p><strong className="text-red-700">PK</strong> Id BIGINT IDENTITY</p>
                  <p>DataHora DATETIME2</p>
                  <p>UsuarioNome VARCHAR(150)</p>
                  <p>Modulo VARCHAR(50)</p>
                  <p>Acao VARCHAR(50)</p>
                  <p>TabelaAfetada VARCHAR(100)</p>
                  <p>Detalhes NVARCHAR(MAX)</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

      {/* TAB: SQL SERVER SCRIPT */}
      {activeSubTab === 'sql' && (
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-2xl p-5 text-slate-200 space-y-3 font-mono text-xs shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Terminal className="w-4 h-4 text-emerald-400" />
                <span className="font-bold text-white">CAMP_SantoAndre_SIGECA_Database_SQLServer2022.sql</span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopySql}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-sans font-semibold transition-colors flex items-center gap-1.5"
                >
                  {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedSql ? 'Copiado!' : 'Copiar Script SQL'}</span>
                </button>
              </div>
            </div>

            <div className="max-h-[550px] overflow-y-auto bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed">
              <pre className="text-[11px] text-emerald-300 whitespace-pre-wrap">
                {SQL_SERVER_2022_SCRIPTS}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB: .NET 8 ARCHITECTURE */}
      {activeSubTab === 'dotnet' && (
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-2xl p-5 text-slate-200 space-y-3 font-mono text-xs shadow-md">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-blue-400" />
                <span className="font-bold text-white">Guia de Implementação .NET 8 Web API & Entity Framework Core</span>
              </div>

              <button
                onClick={handleCopyDotnet}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white rounded-lg text-xs font-sans font-semibold transition-colors flex items-center gap-1.5"
              >
                {copiedDotnet ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedDotnet ? 'Copiado!' : 'Copiar Código C#'}</span>
              </button>
            </div>

            <div className="max-h-[550px] overflow-y-auto bg-slate-950 p-4 rounded-xl border border-slate-800 leading-relaxed">
              <pre className="text-[11px] text-blue-300 whitespace-pre-wrap">
                {DOTNET_8_ARCHITECTURE_GUIDE}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB: MANUAL */}
      {activeSubTab === 'manual' && (
        <div className="space-y-4">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5 text-xs text-slate-700">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div>
                <h3 className="text-base font-black text-slate-900 font-display">
                  Manuais Operacionais e Plano de Implantação
                </h3>
                <p className="text-slate-500 text-xs">
                  Documentação oficial para equipe técnica, assistentes sociais e diretoria do CAMP Santo André.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              
              {/* User Manual Box */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-blue-900 font-bold">
                  <BookOpen className="w-4 h-4" />
                  <span>Manual do Usuário dos Módulos 1 a 7</span>
                </div>
                <div className="max-h-96 overflow-y-auto bg-white p-3.5 rounded-lg border border-slate-200 text-[11px] text-slate-700 leading-relaxed font-sans whitespace-pre-wrap">
                  {USER_MANUAL_GUIDE}
                </div>
              </div>

              {/* Deployment Plan Box */}
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
                <div className="flex items-center gap-2 text-emerald-900 font-bold">
                  <Server className="w-4 h-4" />
                  <span>Plano de Implantação e Segurança LGPD</span>
                </div>
                <div className="max-h-96 overflow-y-auto bg-white p-3.5 rounded-lg border border-slate-200 text-[11px] text-slate-700 leading-relaxed font-sans whitespace-pre-wrap">
                  {DEPLOYMENT_PLAN}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}

    </div>
  );
};
