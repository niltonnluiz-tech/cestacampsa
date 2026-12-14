import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { DashboardView } from './components/Dashboard/DashboardView';
import { AtendidosList } from './components/Atendidos/AtendidosList';
import { AtendidoFormModal } from './components/Atendidos/AtendidoFormModal';
import { AtendidoDetailsModal } from './components/Atendidos/AtendidoDetailsModal';
import { AvaliacaoSocialModal } from './components/AvaliacaoSocial/AvaliacaoSocialModal';
import { AcompanhamentoSocialView } from './components/Acompanhamento/AcompanhamentoSocialView';
import { DoacoesView } from './components/Doacoes/DoacoesView';
import { RelatoriosView } from './components/Relatorios/RelatoriosView';
import { AdminView } from './components/Admin/AdminView';
import { DatabaseDocsView } from './components/DatabaseDocs/DatabaseDocsView';
import { storageService } from './services/storageService';
import { Atendido, Usuario, DoacaoCesta, IndicadoresDashboard } from './types';

export function App() {
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentUser, setCurrentUser] = useState<Usuario>(storageService.getCurrentUser());
  const [atendidos, setAtendidos] = useState<Atendido[]>(storageService.getAtendidos());
  const [doacoes, setDoacoes] = useState<DoacaoCesta[]>(storageService.getDoacoes());
  const [indicadores, setIndicadores] = useState<IndicadoresDashboard>(storageService.getIndicadores());

  // Modal States
  const [isNovoAtendidoModalOpen, setIsNovoAtendidoModalOpen] = useState(false);
  const [atendidoToEdit, setAtendidoToEdit] = useState<Atendido | null>(null);
  const [selectedAtendidoForDetails, setSelectedAtendidoForDetails] = useState<Atendido | null>(null);
  const [selectedAtendidoForAvaliacao, setSelectedAtendidoForAvaliacao] = useState<Atendido | null>(null);
  const [selectedAtendidoIdForAcompanhamento, setSelectedAtendidoIdForAcompanhamento] = useState<string | undefined>(undefined);

  const refreshData = () => {
    setAtendidos(storageService.getAtendidos());
    setDoacoes(storageService.getDoacoes());
    setIndicadores(storageService.getIndicadores());
    setCurrentUser(storageService.getCurrentUser());
  };

  useEffect(() => {
    refreshData();
  }, []);

  const handleUserChange = (user: Usuario) => {
    storageService.setCurrentUser(user);
    setCurrentUser(user);
    refreshData();
  };

  // Quick Action Handlers from Atendidos List / Details
  const handleOpenNovoAtendido = () => {
    setAtendidoToEdit(null);
    setIsNovoAtendidoModalOpen(true);
  };

  const handleOpenEditAtendido = (atendido: Atendido) => {
    setAtendidoToEdit(atendido);
    setIsNovoAtendidoModalOpen(true);
  };

  const handleOpenAvaliacao = (atendido: Atendido) => {
    setSelectedAtendidoForAvaliacao(atendido);
  };

  const handleOpenAcompanhamento = (atendido: Atendido) => {
    setSelectedAtendidoIdForAcompanhamento(atendido.id);
    setActiveTab('acompanhamento');
  };

  const handleOpenDoacao = (atendido: Atendido) => {
    setActiveTab('doacoes');
  };

  const handleOpenDetails = (atendido: Atendido) => {
    setSelectedAtendidoForDetails(atendido);
  };

  const entregasVencidasCount = indicadores.entregasVencidas;

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans text-slate-900 antialiased selection:bg-blue-900 selection:text-white">
      
      {/* Top Header */}
      <Header
        currentUser={currentUser}
        onUserChange={handleUserChange}
        onRefresh={refreshData}
        entregasVencidasCount={entregasVencidasCount}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Navigation Bar */}
      <Navigation
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        currentUser={currentUser}
        entregasVencidasCount={entregasVencidasCount}
      />

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {activeTab === 'dashboard' && (
          <DashboardView
            indicadores={indicadores}
            atendidos={atendidos}
            doacoes={doacoes}
            currentUser={currentUser}
            onNavigateTo={(tab) => setActiveTab(tab)}
          />
        )}

        {activeTab === 'atendidos' && (
          <AtendidosList
            atendidos={atendidos}
            onRefresh={refreshData}
            currentUser={currentUser}
            onOpenNovoAtendido={handleOpenNovoAtendido}
            onOpenEditAtendido={handleOpenEditAtendido}
            onOpenAvaliacao={handleOpenAvaliacao}
            onOpenAcompanhamento={handleOpenAcompanhamento}
            onOpenDoacao={handleOpenDoacao}
            onOpenDetails={handleOpenDetails}
          />
        )}

        {activeTab === 'acompanhamento' && (
          <AcompanhamentoSocialView
            acompanhamentos={storageService.getAcompanhamentos()}
            atendidos={atendidos}
            currentUser={currentUser}
            onRefresh={refreshData}
            selectedAtendidoId={selectedAtendidoIdForAcompanhamento}
          />
        )}

        {activeTab === 'doacoes' && (
          <DoacoesView
            doacoes={doacoes}
            atendidos={atendidos}
            currentUser={currentUser}
            onRefresh={refreshData}
          />
        )}

        {activeTab === 'relatorios' && (
          <RelatoriosView
            atendidos={atendidos}
            doacoes={doacoes}
            currentUser={currentUser}
          />
        )}

        {activeTab === 'administracao' && (
          <AdminView
            currentUser={currentUser}
            onRefresh={refreshData}
          />
        )}

        {activeTab === 'bancodados' && (
          <DatabaseDocsView />
        )}

      </main>

      {/* MODALS */}

      {/* Modal 1: Cadastro / Edição de Atendido */}
      <AtendidoFormModal
        isOpen={isNovoAtendidoModalOpen}
        onClose={() => setIsNovoAtendidoModalOpen(false)}
        onSave={refreshData}
        atendidoToEdit={atendidoToEdit}
      />

      {/* Modal 2: Avaliação Socioeconômica & Motivo */}
      <AvaliacaoSocialModal
        isOpen={!!selectedAtendidoForAvaliacao}
        onClose={() => setSelectedAtendidoForAvaliacao(null)}
        atendido={selectedAtendidoForAvaliacao}
        onSave={refreshData}
        currentUser={currentUser}
      />

      {/* Modal 3: Dossiê 360° do Atendido */}
      <AtendidoDetailsModal
        isOpen={!!selectedAtendidoForDetails}
        onClose={() => setSelectedAtendidoForDetails(null)}
        atendido={selectedAtendidoForDetails}
        currentUser={currentUser}
        onOpenAvaliacao={handleOpenAvaliacao}
        onOpenAcompanhamento={handleOpenAcompanhamento}
        onOpenDoacao={handleOpenDoacao}
      />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-700 font-display">SIGECA</span>
            <span>•</span>
            <span>CAMP Santo André - Centro de Assistência e Motivação de Pessoas</span>
          </div>
          <div>
            <span>Conformidade LGPD • Trilha de Auditoria e Imutabilidade Ativas</span>
          </div>
        </div>
      </footer>

    </div>
  );
}

export default App;
