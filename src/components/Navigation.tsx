import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  HeartHandshake, 
  CalendarDays, 
  FileText, 
  Settings, 
  Database,
  ShieldCheck,
  Clock,
  Sparkles
} from 'lucide-react';
import { Usuario } from '../types';

interface NavigationProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  currentUser: Usuario;
  entregasVencidasCount: number;
}

export const Navigation: React.FC<NavigationProps> = ({
  activeTab,
  setActiveTab,
  currentUser,
  entregasVencidasCount
}) => {
  const navItems = [
    {
      id: 'dashboard',
      label: 'Dashboard',
      icon: LayoutDashboard,
      description: 'Indicadores e Gráficos'
    },
    {
      id: 'atendidos',
      label: 'Atendidos',
      icon: Users,
      description: 'Cadastro e Avaliação Social'
    },
    {
      id: 'acompanhamento',
      label: 'Acompanhamento',
      icon: HeartHandshake,
      badge: 'Abas Sociais',
      description: 'Histórico Eleni, Claudete, Rayssa'
    },
    {
      id: 'doacoes',
      label: 'Doações & Calendário',
      icon: CalendarDays,
      badge: entregasVencidasCount > 0 ? `${entregasVencidasCount} Vencidas` : undefined,
      badgeColor: 'bg-red-500 text-white',
      description: 'Distribuição de Cestas'
    },
    {
      id: 'relatorios',
      label: 'Relatórios PDF',
      icon: FileText,
      description: 'Exportação com Logo Oficial'
    },
    {
      id: 'administracao',
      label: 'Administração',
      icon: Settings,
      disabled: currentUser.perfil === 'Somente Leitura' || currentUser.perfil === 'Coordenação',
      description: 'Usuários, Perfis e Tabelas'
    },
    {
      id: 'bancodados',
      label: 'Banco & Docs',
      icon: Database,
      description: 'DER, SQL Server 2022 e .NET 8'
    }
  ];

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-1 sm:space-x-2 overflow-x-auto py-2 scrollbar-none">
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                disabled={item.disabled}
                className={`flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap relative ${
                  isActive
                    ? 'bg-blue-900 text-white shadow-sm shadow-blue-900/20'
                    : item.disabled
                    ? 'opacity-40 cursor-not-allowed text-slate-400'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-blue-200' : 'text-slate-500'}`} />
                <span>{item.label}</span>

                {item.badge && (
                  <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                    item.badgeColor || (isActive ? 'bg-blue-800 text-blue-100' : 'bg-blue-100 text-blue-800')
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
