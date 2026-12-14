import React, { useState } from 'react';
import { 
  HeartHandshake, 
  User, 
  ChevronDown, 
  ShieldCheck, 
  Bell, 
  Database, 
  Sparkles,
  LogOut,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { Usuario, PerfilAcesso } from '../types';
import { storageService } from '../services/storageService';
import { INITIAL_USUARIOS } from '../data/initialData';

interface HeaderProps {
  currentUser: Usuario;
  onUserChange: (user: Usuario) => void;
  onRefresh: () => void;
  entregasVencidasCount: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentUser,
  onUserChange,
  onRefresh,
  entregasVencidasCount,
  activeTab,
  setActiveTab
}) => {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [resetSuccess, setResetSuccess] = useState(false);

  const handleSelectUser = (user: Usuario) => {
    storageService.setCurrentUser(user);
    onUserChange(user);
    setShowUserMenu(false);
    onRefresh();
  };

  const handleResetData = () => {
    if (window.confirm('Deseja restaurar o banco de dados para os dados padrão da instituição CAMP Santo André?')) {
      storageService.resetToFactoryData();
      onRefresh();
      setResetSuccess(true);
      setTimeout(() => setResetSuccess(false), 3000);
    }
  };

  const getRoleBadgeColor = (role: PerfilAcesso) => {
    switch (role) {
      case 'Administrador':
        return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'Assistente Social':
        return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Coordenação':
        return 'bg-emerald-100 text-emerald-800 border-emerald-200';
      case 'Somente Leitura':
        return 'bg-slate-100 text-slate-800 border-slate-200';
      default:
        return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  };

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Entity Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-700 to-indigo-900 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
              <HeartHandshake className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg text-slate-900 tracking-tight font-display">
                  CAMP SANTO ANDRÉ
                </span>
                <span className="px-2 py-0.5 text-[11px] font-semibold bg-blue-50 text-blue-700 rounded-md border border-blue-200/60">
                  SIGECA v2.0
                </span>
              </div>
              <p className="text-xs text-slate-500 hidden sm:block">
                Gestão de Cestas de Alimentos e Acompanhamento Social
              </p>
            </div>
          </div>

          {/* Right Action Bar */}
          <div className="flex items-center gap-3">
            
            {/* Database & Reset shortcut */}
            <button
              onClick={() => setActiveTab('bancodados')}
              title="Estrutura SQL Server 2022 e DER"
              className={`hidden md:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                activeTab === 'bancodados'
                  ? 'bg-blue-50 text-blue-700 border-blue-300'
                  : 'text-slate-600 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Database className="w-3.5 h-3.5 text-blue-600" />
              <span>SQL Server 2022</span>
            </button>

            {/* Notifications / Overdue Alert */}
            <div className="relative">
              <button
                onClick={() => setShowNotification(!showNotification)}
                className={`relative p-2 rounded-lg border transition-colors ${
                  entregasVencidasCount > 0 
                    ? 'border-amber-300 bg-amber-50 text-amber-700 hover:bg-amber-100' 
                    : 'border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
                title="Notificações e Alertas"
              >
                <Bell className="w-4 h-4" />
                {entregasVencidasCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[10px] font-bold text-white ring-2 ring-white">
                    {entregasVencidasCount}
                  </span>
                )}
              </button>

              {showNotification && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-50">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-1.5">
                      <Bell className="w-4 h-4 text-blue-600" />
                      Alertas do Sistema
                    </h4>
                    <span className="text-xs text-slate-400">Hoje</span>
                  </div>
                  
                  <div className="mt-3 space-y-2.5">
                    {entregasVencidasCount > 0 ? (
                      <div className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs">
                        <p className="font-semibold text-red-800 flex items-center gap-1">
                          ⚠️ {entregasVencidasCount} Entrega(s) Vencida(s)
                        </p>
                        <p className="text-red-700 mt-1">
                          Existem doações com data prevista expirada necessitando de contato ou remarcação.
                        </p>
                        <button
                          onClick={() => {
                            setActiveTab('doacoes');
                            setShowNotification(false);
                          }}
                          className="mt-2 text-xs font-semibold text-red-900 underline hover:text-red-800"
                        >
                          Ver no Calendário de Doações &rarr;
                        </button>
                      </div>
                    ) : (
                      <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
                        <p className="font-semibold flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                          Todas as entregas em dia!
                        </p>
                        <p className="text-emerald-700 mt-0.5">Nenhuma cesta vencida no momento.</p>
                      </div>
                    )}

                    <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs text-slate-600">
                      <p className="font-medium text-slate-800">🔒 Segurança & LGPD Ativa</p>
                      <p className="text-slate-500 mt-0.5">Trilha de auditoria registrando acessos e consultas.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Current User Switcher Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-2.5 p-1.5 pr-3 rounded-xl border border-slate-200 hover:bg-slate-50 transition-all text-left"
              >
                <img
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150'}
                  alt={currentUser.nome}
                  className="w-8 h-8 rounded-lg object-cover ring-1 ring-slate-200"
                  referrerPolicy="no-referrer"
                />
                <div className="hidden sm:block">
                  <div className="text-xs font-bold text-slate-800 leading-tight">
                    {currentUser.nome.split(' ')[0]} {currentUser.nome.split(' ')[1] || ''}
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <span className={`text-[10px] font-medium px-1.5 py-0.2 rounded border ${getRoleBadgeColor(currentUser.perfil)}`}>
                      {currentUser.perfil}
                    </span>
                  </div>
                </div>
                <ChevronDown className="w-4 h-4 text-slate-400" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-50 animate-in fade-in zoom-in-95 duration-100">
                  <div className="px-3 py-2 border-b border-slate-100">
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
                      Alternar Perfil / Usuário
                    </p>
                    <p className="text-xs text-slate-600 mt-0.5">
                      Teste o sistema com permissões reais:
                    </p>
                  </div>

                  <div className="py-1 max-h-64 overflow-y-auto space-y-1">
                    {INITIAL_USUARIOS.map(u => {
                      const isSelected = u.id === currentUser.id;
                      return (
                        <button
                          key={u.id}
                          onClick={() => handleSelectUser(u)}
                          className={`w-full flex items-center justify-between p-2 rounded-lg text-left text-xs transition-colors ${
                            isSelected 
                              ? 'bg-blue-50 text-blue-900 font-semibold' 
                              : 'hover:bg-slate-50 text-slate-700'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <img 
                              src={u.avatarUrl} 
                              alt={u.nome} 
                              className="w-7 h-7 rounded-md object-cover" 
                              referrerPolicy="no-referrer"
                            />
                            <div>
                              <p className="text-slate-800 font-medium">{u.nome}</p>
                              <p className="text-[11px] text-slate-500">{u.cargo}</p>
                            </div>
                          </div>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded border ${getRoleBadgeColor(u.perfil)}`}>
                            {u.perfil}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="pt-2 mt-1 border-t border-slate-100 flex flex-col gap-1.5 px-1">
                    <button
                      onClick={() => {
                        const newUrl = prompt('Digite a URL da sua nova foto de perfil (Avatar):', currentUser.avatarUrl || '');
                        if (newUrl !== null) {
                          const updated = { ...currentUser, avatarUrl: newUrl.trim() || currentUser.avatarUrl };
                          storageService.saveUsuario(updated);
                          onUserChange(updated);
                          setShowUserMenu(false);
                          onRefresh();
                        }
                      }}
                      className="w-full text-left text-xs text-blue-800 hover:bg-blue-50 px-2 py-1.5 rounded-lg font-medium transition-colors flex items-center gap-1.5"
                    >
                      <span>📷 Alterar Minha Foto de Perfil</span>
                    </button>

                    <div className="flex items-center justify-between pt-1 border-t border-slate-100">
                      <button
                        onClick={handleResetData}
                        className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-red-600 transition-colors p-1"
                        title="Restaurar dados iniciais"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>Restaurar Base</span>
                      </button>
                      {resetSuccess && (
                        <span className="text-[11px] text-emerald-600 font-medium">
                          Dados restaurados!
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

          </div>

        </div>
      </div>
    </header>
  );
};
