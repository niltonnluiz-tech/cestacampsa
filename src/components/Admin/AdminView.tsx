import React, { useState } from 'react';
import { 
  Settings, 
  Users, 
  ShieldCheck, 
  UserPlus, 
  BookOpen, 
  Building2, 
  Package, 
  Clock, 
  Plus,
  Trash2,
  Edit,
  Save,
  Search,
  Filter,
  AlertCircle
} from 'lucide-react';
import { Usuario, Perfil, PerfilAcesso, Colaborador, TurmaSala, ProgramaEducacional, TipoCesta, LogAuditoria, InstituicaoConfig } from '../../types';
import { storageService } from '../../services/storageService';

interface AdminViewProps {
  currentUser: Usuario;
  onRefresh: () => void;
}

export const AdminView: React.FC<AdminViewProps> = ({
  currentUser,
  onRefresh
}) => {
  const [adminTab, setAdminTab] = useState<'usuarios' | 'instituicao' | 'perfis' | 'colaboradores' | 'turmas' | 'programas' | 'cestas' | 'auditoria'>('usuarios');
  
  // Data states from storage
  const [usuarios, setUsuarios] = useState<Usuario[]>(storageService.getUsuarios());
  const [perfis, setPerfis] = useState<Perfil[]>(storageService.getPerfis());
  const [instituicao, setInstituicao] = useState<InstituicaoConfig>(storageService.getInstituicao());
  const [colaboradores, setColaboradores] = useState<Colaborador[]>(storageService.getColaboradores());
  const [turmas, setTurmas] = useState<TurmaSala[]>(storageService.getTurmas());
  const [programas, setProgramas] = useState<ProgramaEducacional[]>(storageService.getProgramas());
  const [tiposCesta, setTiposCesta] = useState<TipoCesta[]>(storageService.getTiposCestas());
  const [logs, setLogs] = useState<LogAuditoria[]>(storageService.getLogs());

  // Editing User State
  const [editingUsuario, setEditingUsuario] = useState<Usuario | null>(null);

  // Form states for adding items
  const [novoUsuarioNome, setNovoUsuarioNome] = useState('');
  const [novoUsuarioEmail, setNovoUsuarioEmail] = useState('');
  const [novoUsuarioCargo, setNovoUsuarioCargo] = useState('Assistente Social');
  const [novoUsuarioPerfil, setNovoUsuarioPerfil] = useState<PerfilAcesso>('Assistente Social');
  const [novoUsuarioAvatar, setNovoUsuarioAvatar] = useState('');

  const [novoColabNome, setNovoColabNome] = useState('');
  const [novoColabCargo, setNovoColabCargo] = useState('Educador Social');
  const [novoColabSetor, setNovoColabSetor] = useState('Pedagógico');

  const [novaTurmaNome, setNovaTurmaNome] = useState('');
  const [novaTurmaSala, setNovaTurmaSala] = useState('');
  const [novaTurmaPeriodo, setNovaTurmaPeriodo] = useState<'Manhã' | 'Tarde' | 'Integral'>('Manhã');

  const [novoTipoCestaNome, setNovoTipoCestaNome] = useState('');
  const [novoTipoCestaDesc, setNovoTipoCestaDesc] = useState('');
  const [novoTipoCestaPeso, setNovoTipoCestaPeso] = useState(15);

  // Audit filters
  const [auditoriaFilter, setAuditoriaFilter] = useState('Todos');
  const [auditoriaSearch, setAuditoriaSearch] = useState('');

  const refreshAll = () => {
    setUsuarios(storageService.getUsuarios());
    setPerfis(storageService.getPerfis());
    setInstituicao(storageService.getInstituicao());
    setColaboradores(storageService.getColaboradores());
    setTurmas(storageService.getTurmas());
    setProgramas(storageService.getProgramas());
    setTiposCesta(storageService.getTiposCestas());
    setLogs(storageService.getLogs());
    onRefresh();
  };

  // Handlers
  const handleAddUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoUsuarioNome.trim() || !novoUsuarioEmail.trim()) return;

    const novo: Usuario = {
      id: `usr-${Date.now()}`,
      nome: novoUsuarioNome.trim(),
      email: novoUsuarioEmail.trim(),
      cargo: novoUsuarioCargo.trim(),
      perfil: novoUsuarioPerfil,
      ativo: true,
      avatarUrl: novoUsuarioAvatar.trim() || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
      ultimoAcesso: 'Nunca'
    };

    storageService.saveUsuario(novo);
    setNovoUsuarioNome('');
    setNovoUsuarioEmail('');
    setNovoUsuarioAvatar('');
    refreshAll();
  };

  const handleUpdateUsuario = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUsuario) return;
    storageService.saveUsuario(editingUsuario);
    setEditingUsuario(null);
    refreshAll();
  };

  const handleDeleteUsuario = (id: string) => {
    if (window.confirm('Tem certeza que deseja excluir este usuário do sistema?')) {
      storageService.deleteUsuario(id);
      refreshAll();
    }
  };

  const handleSaveInstituicao = (e: React.FormEvent) => {
    e.preventDefault();
    storageService.saveInstituicao(instituicao);
    alert('Dados da instituição atualizados com sucesso!');
    refreshAll();
  };

  const handleTogglePermission = (perfilId: string, moduloKey: string, permKey: string) => {
    const updatedPerfis = perfis.map(p => {
      if (p.id === perfilId) {
        const mod = (p.permissoes as any)[moduloKey];
        if (mod) {
          mod[permKey] = !mod[permKey];
        }
      }
      return p;
    });
    setPerfis(updatedPerfis);
    const targetPerfil = updatedPerfis.find(p => p.id === perfilId);
    if (targetPerfil) {
      storageService.savePerfil(targetPerfil);
    }
  };

  const handleAddColaborador = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoColabNome.trim()) return;

    const novo: Colaborador = {
      id: `colab-${Date.now()}`,
      nome: novoColabNome.trim(),
      cargo: novoColabCargo.trim(),
      setor: novoColabSetor.trim(),
      email: `${novoColabNome.toLowerCase().replace(/\s+/g, '.')}@campsantoandre.org.br`,
      telefone: '(11) 4433-2200',
      ativo: true
    };

    storageService.saveColaborador(novo);
    setNovoColabNome('');
    refreshAll();
  };

  const handleAddTurma = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novaTurmaNome.trim()) return;

    const seq = Math.floor(Math.random() * 900 + 100);
    const nova: TurmaSala = {
      id: `turma-${Date.now()}`,
      codigo: `TUR-${seq}`,
      nome: novaTurmaNome.trim(),
      programaId: 'prog-prep',
      anoLetivo: '2026',
      sala: novaTurmaSala.trim() || 'Sala Geral',
      periodo: novaTurmaPeriodo,
      capacidade: 35,
      ativo: true
    };

    storageService.saveTurma(nova);
    setNovaTurmaNome('');
    setNovaTurmaSala('');
    refreshAll();
  };

  const handleAddTipoCesta = (e: React.FormEvent) => {
    e.preventDefault();
    if (!novoTipoCestaNome.trim()) return;

    const nova: TipoCesta = {
      id: `cesta-${Date.now()}`,
      nome: novoTipoCestaNome.trim(),
      descricao: novoTipoCestaDesc.trim(),
      itensResumo: 'Arroz 5kg, Feijão 2kg, Óleo, Açúcar, Leite em Pó, Macarrão',
      pesoKg: novoTipoCestaPeso,
      ativo: true
    };

    storageService.saveTipoCesta(nova);
    setNovoTipoCestaNome('');
    setNovoTipoCestaDesc('');
    refreshAll();
  };

  const handleToggleUsuarioStatus = (u: Usuario) => {
    storageService.saveUsuario({ ...u, ativo: !u.ativo });
    refreshAll();
  };

  const handleResetFactory = () => {
    if (window.confirm('Deseja redefinir todos os dados para o padrão institucional do CAMP Santo André?')) {
      storageService.resetToFactoryData();
      refreshAll();
      window.location.reload();
    }
  };

  // Filtered Logs
  const filteredLogs = logs.filter(l => {
    const matchModulo = auditoriaFilter === 'Todos' || l.modulo === auditoriaFilter;
    const matchSearch = !auditoriaSearch.trim() || 
      l.detalhes.toLowerCase().includes(auditoriaSearch.toLowerCase()) ||
      l.usuarioNome.toLowerCase().includes(auditoriaSearch.toLowerCase()) ||
      l.operacao.toLowerCase().includes(auditoriaSearch.toLowerCase());
    return matchModulo && matchSearch;
  });

  return (
    <div className="space-y-6">
      
      {/* Top Banner */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2.5">
            <Settings className="w-6 h-6 text-blue-900" />
            <h2 className="text-xl font-black text-slate-900 font-display">
              Módulo 7: Administração, Instituição e Auditoria
            </h2>
          </div>
          <p className="text-xs text-slate-500 mt-1">
            Gestão completa de usuários, edição de dados da instituição, matriz de permissões RBAC e log unificado de auditoria.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleResetFactory}
            className="px-3 py-2 text-xs font-semibold text-red-700 hover:text-red-900 hover:bg-red-50 rounded-xl border border-red-200 transition-colors"
          >
            Restaurar Base Padrão
          </button>
        </div>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="bg-white p-2 rounded-2xl border border-slate-200 shadow-xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {[
            { id: 'usuarios', label: 'Usuários & Permissões', icon: Users, count: usuarios.length },
            { id: 'instituicao', label: 'Dados da Instituição', icon: Building2, count: 1 },
            { id: 'perfis', label: 'Matriz de Acessos', icon: ShieldCheck, count: perfis.length },
            { id: 'colaboradores', label: 'Colaboradores', icon: UserPlus, count: colaboradores.length },
            { id: 'turmas', label: 'Turmas e Salas', icon: BookOpen, count: turmas.length },
            { id: 'cestas', label: 'Tipos de Cestas', icon: Package, count: tiposCesta.length },
            { id: 'auditoria', label: 'Log de Auditoria', icon: Clock, count: logs.length }
          ].map(t => {
            const Icon = t.icon;
            const isActive = adminTab === t.id;

            return (
              <button
                key={t.id}
                onClick={() => setAdminTab(t.id as any)}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{t.label}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-blue-800 text-blue-100' : 'bg-slate-100 text-slate-700'
                }`}>
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB CONTENT: USUÁRIOS */}
      {adminTab === 'usuarios' && (
        <div className="space-y-5">
          
          {/* Form: Novo Usuário */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-blue-700" />
              <span>Cadastrar Novo Usuário no Sistema</span>
            </h3>

            <form onSubmit={handleAddUsuario} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Nome Completo"
                value={novoUsuarioNome}
                onChange={e => setNovoUsuarioNome(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
              <input
                type="email"
                required
                placeholder="E-mail Institucional"
                value={novoUsuarioEmail}
                onChange={e => setNovoUsuarioEmail(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
              <input
                type="text"
                required
                placeholder="Cargo (ex: Assistente Social)"
                value={novoUsuarioCargo}
                onChange={e => setNovoUsuarioCargo(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden"
              />
              <select
                value={novoUsuarioPerfil}
                onChange={e => setNovoUsuarioPerfil(e.target.value as any)}
                className="px-3 py-2 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 outline-hidden bg-white"
              >
                <option value="Administrador">Administrador</option>
                <option value="Assistente Social">Assistente Social</option>
                <option value="Coordenação">Coordenação</option>
                <option value="Somente Leitura">Somente Leitura</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold transition-colors flex items-center justify-center gap-1.5 shadow-xs"
              >
                <Plus className="w-4 h-4" />
                <span>Adicionar</span>
              </button>
            </form>
          </div>

          {/* Lista de Usuários com Ações de Edição e Exclusão */}
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 py-3">Usuário</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3">Perfil de Acesso</th>
                  <th className="px-4 py-3">Último Acesso</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Ações</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {usuarios.map(u => (
                  <tr key={u.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3.5 flex items-center gap-3">
                      <img
                        src={u.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'}
                        alt={u.nome}
                        className="w-9 h-9 rounded-lg object-cover ring-1 ring-slate-200"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <div className="font-bold text-slate-900">{u.nome}</div>
                        <p className="text-[11px] text-slate-500">{u.email}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">{u.cargo}</td>
                    <td className="px-4 py-3.5">
                      <span className={`inline-block text-[10px] font-bold px-2 py-0.5 rounded-md ${
                        u.perfil === 'Administrador' ? 'bg-red-100 text-red-900' :
                        u.perfil === 'Assistente Social' ? 'bg-blue-100 text-blue-900' :
                        u.perfil === 'Coordenação' ? 'bg-purple-100 text-purple-900' : 'bg-slate-100 text-slate-800'
                      }`}>
                        {u.perfil}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500 font-mono text-[11px]">{u.ultimoAcesso || 'Nunca'}</td>
                    <td className="px-4 py-3.5">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        u.ativo ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }`}>
                        {u.ativo ? 'Ativo' : 'Inativo'}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right space-x-2">
                      <button
                        onClick={() => setEditingUsuario(u)}
                        className="px-2.5 py-1 bg-blue-50 text-blue-800 hover:bg-blue-100 rounded-lg font-semibold transition-colors"
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleToggleUsuarioStatus(u)}
                        className="px-2.5 py-1 bg-slate-100 text-slate-700 hover:bg-slate-200 rounded-lg font-semibold transition-colors"
                      >
                        {u.ativo ? 'Desativar' : 'Ativar'}
                      </button>
                      <button
                        onClick={() => handleDeleteUsuario(u.id)}
                        className="px-2.5 py-1 bg-red-50 text-red-700 hover:bg-red-100 rounded-lg font-semibold transition-colors"
                      >
                        Excluir
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Modal de Edição de Usuário */}
          {editingUsuario && (
            <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 shadow-xl border border-slate-200">
                <h3 className="text-base font-bold text-slate-900">Editar Usuário</h3>
                <form onSubmit={handleUpdateUsuario} className="space-y-3 text-xs">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Nome Completo</label>
                    <input
                      type="text"
                      required
                      value={editingUsuario.nome}
                      onChange={e => setEditingUsuario({ ...editingUsuario, nome: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">E-mail</label>
                    <input
                      type="email"
                      required
                      value={editingUsuario.email}
                      onChange={e => setEditingUsuario({ ...editingUsuario, email: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Cargo</label>
                    <input
                      type="text"
                      required
                      value={editingUsuario.cargo}
                      onChange={e => setEditingUsuario({ ...editingUsuario, cargo: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">URL da Foto (Avatar)</label>
                    <input
                      type="text"
                      value={editingUsuario.avatarUrl || ''}
                      onChange={e => setEditingUsuario({ ...editingUsuario, avatarUrl: e.target.value })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl"
                    />
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Perfil de Acesso</label>
                    <select
                      value={editingUsuario.perfil}
                      onChange={e => setEditingUsuario({ ...editingUsuario, perfil: e.target.value as any })}
                      className="w-full px-3 py-2 border border-slate-300 rounded-xl bg-white"
                    >
                      <option value="Administrador">Administrador</option>
                      <option value="Assistente Social">Assistente Social</option>
                      <option value="Coordenação">Coordenação</option>
                      <option value="Somente Leitura">Somente Leitura</option>
                    </select>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setEditingUsuario(null)}
                      className="px-4 py-2 border border-slate-300 rounded-xl font-semibold text-slate-600 hover:bg-slate-50"
                    >
                      Cancelar
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 bg-blue-900 text-white rounded-xl font-bold hover:bg-blue-800"
                    >
                      Salvar Alterações
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

        </div>
      )}

      {/* TAB CONTENT: DADOS DA INSTITUIÇÃO */}
      {adminTab === 'instituicao' && (
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-5">
          <div>
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Building2 className="w-5 h-5 text-blue-800" />
              <span>Edição de Dados Oficiais da Instituição</span>
            </h3>
            <p className="text-xs text-slate-500 mt-1">
              Estes dados são exibidos nos relatórios oficiais em PDF, cabeçalhos e dossiês sociais do CAMP Santo André.
            </p>
          </div>

          <form onSubmit={handleSaveInstituicao} className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Nome Fantasia</label>
              <input
                type="text"
                required
                value={instituicao.nome}
                onChange={e => setInstituicao({ ...instituicao, nome: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">CNPJ</label>
              <input
                type="text"
                required
                value={instituicao.cnpj}
                onChange={e => setInstituicao({ ...instituicao, cnpj: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Razão Social</label>
              <input
                type="text"
                required
                value={instituicao.razaoSocial}
                onChange={e => setInstituicao({ ...instituicao, razaoSocial: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block font-bold text-slate-700 mb-1">Endereço Completo</label>
              <input
                type="text"
                required
                value={instituicao.endereco}
                onChange={e => setInstituicao({ ...instituicao, endereco: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Telefone de Contato</label>
              <input
                type="text"
                required
                value={instituicao.telefone}
                onChange={e => setInstituicao({ ...instituicao, telefone: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">E-mail Institucional</label>
              <input
                type="email"
                required
                value={instituicao.email}
                onChange={e => setInstituicao({ ...instituicao, email: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">Responsável Legal / Técnico</label>
              <input
                type="text"
                required
                value={instituicao.responsavelLegal}
                onChange={e => setInstituicao({ ...instituicao, responsavelLegal: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block font-bold text-slate-700 mb-1">URL do Logotipo Oficial</label>
              <input
                type="text"
                required
                value={instituicao.logoUrl}
                onChange={e => setInstituicao({ ...instituicao, logoUrl: e.target.value })}
                className="w-full px-3 py-2 border border-slate-300 rounded-xl"
              />
            </div>

            <div className="sm:col-span-2 pt-3 flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center gap-2 shadow-sm"
              >
                <Save className="w-4 h-4" />
                <span>Salvar Dados da Instituição</span>
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB CONTENT: PERFIS E PERMISSÕES (RBAC) */}
      {adminTab === 'perfis' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="font-bold text-slate-900 text-sm mb-1">
              Edição da Matriz de Permissões por Perfil (RBAC)
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Marque ou desmarque os privilégios de cada perfil para personalizar o acesso aos módulos do sistema.
            </p>

            <div className="space-y-6">
              {perfis.map(p => (
                <div key={p.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="font-bold text-slate-900 text-xs flex items-center gap-1.5">
                      <ShieldCheck className="w-4 h-4 text-blue-700" />
                      {p.nome}
                    </span>
                    <span className="text-[11px] text-slate-500">{p.descricao}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                    {Object.entries(p.permissoes).map(([modKey, modVal]: [string, any]) => (
                      <div key={modKey} className="bg-white p-3 rounded-lg border border-slate-200 space-y-1.5">
                        <span className="font-bold text-slate-800 capitalize block border-b pb-1 text-[11px]">
                          {modKey}
                        </span>
                        <div className="space-y-1 pt-1 text-[11px]">
                          {Object.entries(modVal).map(([permKey, permVal]: [string, any]) => (
                            <label key={permKey} className="flex items-center gap-2 cursor-pointer hover:text-blue-900">
                              <input
                                type="checkbox"
                                checked={Boolean(permVal)}
                                onChange={() => handleTogglePermission(p.id, modKey, permKey)}
                                className="rounded text-blue-900 focus:ring-blue-500 w-3.5 h-3.5"
                              />
                              <span className="capitalize">{permKey}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: COLABORADORES */}
      {adminTab === 'colaboradores' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Cadastrar Colaborador para Campo "Indicação"
            </h3>
            <form onSubmit={handleAddColaborador} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Nome do Colaborador"
                value={novoColabNome}
                onChange={e => setNovoColabNome(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <input
                type="text"
                required
                placeholder="Cargo (ex: Professor, Psicólogo)"
                value={novoColabCargo}
                onChange={e => setNovoColabCargo(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <input
                type="text"
                required
                placeholder="Setor (ex: Pedagógico, Social)"
                value={novoColabSetor}
                onChange={e => setNovoColabSetor(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Salvar</span>
              </button>
            </form>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 py-3">Nome</th>
                  <th className="px-4 py-3">Cargo</th>
                  <th className="px-4 py-3">Setor</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {colaboradores.map(c => (
                  <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-4 py-3 font-bold text-slate-900">{c.nome}</td>
                    <td className="px-4 py-3 text-slate-700">{c.cargo}</td>
                    <td className="px-4 py-3 text-slate-500">{c.setor}</td>
                    <td className="px-4 py-3 text-emerald-700 font-bold">Ativo</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB CONTENT: TURMAS E SALAS */}
      {adminTab === 'turmas' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Cadastro Livre de Turmas / Salas pelo Administrador
            </h3>
            <form onSubmit={handleAddTurma} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Nome da Turma (ex: Preparatório 04)"
                value={novaTurmaNome}
                onChange={e => setNovaTurmaNome(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <input
                type="text"
                placeholder="Sala (ex: Sala 05 - Bloco A)"
                value={novaTurmaSala}
                onChange={e => setNovaTurmaSala(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <select
                value={novaTurmaPeriodo}
                onChange={e => setNovaTurmaPeriodo(e.target.value as any)}
                className="px-3 py-2 border border-slate-300 rounded-xl bg-white"
              >
                <option value="Manhã">Manhã</option>
                <option value="Tarde">Tarde</option>
                <option value="Integral">Integral</option>
              </select>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Cadastrar Turma</span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {turmas.map(t => (
              <div key={t.id} className="bg-white p-4 rounded-xl border border-slate-200 shadow-xs space-y-1 text-xs">
                <h4 className="font-bold text-slate-900">{t.nome}</h4>
                <p className="text-slate-500">{t.sala} • Período: <strong>{t.periodo}</strong></p>
                <p className="text-[10px] text-slate-400">Capacidade: {t.capacidade} alunos</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: TIPOS DE CESTAS */}
      {adminTab === 'cestas' && (
        <div className="space-y-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
              Cadastrar / Gerenciar Tipos de Cestas de Alimentos
            </h3>
            <form onSubmit={handleAddTipoCesta} className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="Nome do Tipo (ex: Cesta Nutricional)"
                value={novoTipoCestaNome}
                onChange={e => setNovoTipoCestaNome(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <input
                type="text"
                placeholder="Descrição resumida"
                value={novoTipoCestaDesc}
                onChange={e => setNovoTipoCestaDesc(e.target.value)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <input
                type="number"
                placeholder="Peso kg estimado"
                value={novoTipoCestaPeso}
                onChange={e => setNovoTipoCestaPeso(parseFloat(e.target.value) || 15)}
                className="px-3 py-2 border border-slate-300 rounded-xl"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-blue-900 hover:bg-blue-800 text-white rounded-xl font-bold flex items-center justify-center gap-1"
              >
                <Plus className="w-4 h-4" />
                <span>Salvar Cesta</span>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {tiposCesta.map(c => (
              <div key={c.id} className="bg-white p-4 rounded-xl border border-slate-200 space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900">{c.nome}</h4>
                  <span className="font-mono text-slate-500 font-bold">{c.pesoKg} kg</span>
                </div>
                <p className="text-slate-600">{c.descricao}</p>
                <div className="pt-2 border-t border-slate-100">
                  <span className="text-[11px] text-slate-500">{c.itensResumo}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: LOG DE AUDITORIA & BUSCA */}
      {adminTab === 'auditoria' && (
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-blue-800" />
              <span className="font-bold text-slate-800">Trilha Completa de Ações e Auditoria (LGPD)</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Pesquisar em logs..."
                  value={auditoriaSearch}
                  onChange={e => setAuditoriaSearch(e.target.value)}
                  className="pl-8 pr-3 py-1.5 border border-slate-300 rounded-lg bg-white text-xs outline-hidden w-48 sm:w-60"
                />
              </div>

              <select
                value={auditoriaFilter}
                onChange={e => setAuditoriaFilter(e.target.value)}
                className="px-3 py-1.5 border border-slate-300 rounded-lg bg-white text-xs font-semibold"
              >
                <option value="Todos">Todos os Módulos</option>
                <option value="Cadastro Atendidos">Cadastro Atendidos</option>
                <option value="Avaliação Social">Avaliação Social</option>
                <option value="Acompanhamento Social">Acompanhamento Social</option>
                <option value="Doações de Cestas">Doações de Cestas</option>
                <option value="Relatórios">Relatórios</option>
                <option value="Administração">Administração</option>
                <option value="Segurança & Usuários">Segurança & Usuários</option>
              </select>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-600 font-bold uppercase tracking-wider text-[10px]">
                <tr>
                  <th className="px-4 py-3">Data e Hora</th>
                  <th className="px-4 py-3">Módulo</th>
                  <th className="px-4 py-3">Operação</th>
                  <th className="px-4 py-3">Usuário</th>
                  <th className="px-4 py-3">Detalhes da Ação</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {filteredLogs.length > 0 ? (
                  filteredLogs.map(l => (
                    <tr key={l.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 font-mono text-[11px] text-slate-500">{l.dataHora}</td>
                      <td className="px-4 py-3">
                        <span className="font-semibold text-slate-800 bg-slate-100 px-2 py-0.5 rounded text-[11px]">
                          {l.modulo}
                        </span>
                      </td>
                      <td className="px-4 py-3 font-mono font-bold text-[11px] text-blue-900">{l.operacao}</td>
                      <td className="px-4 py-3 text-slate-700 font-medium">{l.usuarioNome} ({l.usuarioPerfil})</td>
                      <td className="px-4 py-3 text-slate-600 max-w-md truncate" title={l.detalhes}>
                        {l.detalhes}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-4 py-8 text-center text-slate-400">
                      Nenhum registro de log encontrado com os filtros informados.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

    </div>
  );
};
