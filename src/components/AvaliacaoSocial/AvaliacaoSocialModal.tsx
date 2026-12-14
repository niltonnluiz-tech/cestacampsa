import React, { useState, useEffect } from 'react';
import { 
  X, 
  HeartHandshake, 
  Save, 
  AlertTriangle, 
  DollarSign, 
  Users, 
  Clock, 
  UserCheck, 
  Plus, 
  Trash2,
  CheckCircle2,
  HelpCircle,
  FileSpreadsheet
} from 'lucide-react';
import { Atendido, AvaliacaoSocial, MembroFamiliar, PrioridadeSocial, Usuario } from '../../types';
import { storageService } from '../../services/storageService';

interface AvaliacaoSocialModalProps {
  isOpen: boolean;
  onClose: () => void;
  atendido: Atendido | null;
  onSave: () => void;
  currentUser: Usuario;
}

export const AvaliacaoSocialModal: React.FC<AvaliacaoSocialModalProps> = ({
  isOpen,
  onClose,
  atendido,
  onSave,
  currentUser
}) => {
  const [motivo, setMotivo] = useState('');
  const [prioridade, setPrioridade] = useState<PrioridadeSocial>('Moderada');
  const [rendaPerCapitaManual, setRendaPerCapitaManual] = useState<number>(0);
  const [modoCalculo, setModoCalculo] = useState<'automatico' | 'manual'>('automatico');
  
  // Membros familiares
  const [membros, setMembros] = useState<MembroFamiliar[]>([]);
  const [tipoMoradia, setTipoMoradia] = useState<'Própria' | 'Alugada' | 'Cedida' | 'Área de Risco' | 'Outro'>('Alugada');
  const [beneficios, setBeneficios] = useState<string[]>([]);
  const [parecerTecnico, setParecerTecnico] = useState('');
  const [novoBeneficio, setNovoBeneficio] = useState('');

  // Novo membro temporário
  const [novoMembroNome, setNovoMembroNome] = useState('');
  const [novoMembroParentesco, setNovoMembroParentesco] = useState('Irmão(ã)');
  const [novoMembroIdade, setNovoMembroIdade] = useState('14');
  const [novoMembroOcupacao, setNovoMembroOcupacao] = useState('Estudante');
  const [novoMembroRenda, setNovoMembroRenda] = useState('0');

  useEffect(() => {
    if (isOpen && atendido) {
      const existing = atendido.avaliacaoSocial;
      if (existing) {
        setMotivo(existing.motivoReceberCesta || '');
        setPrioridade(existing.prioridade || 'Moderada');
        setRendaPerCapitaManual(existing.rendaPerCapita || 0);
        setMembros(existing.membrosFamilia || []);
        setTipoMoradia(existing.tipoMoradia || 'Alugada');
        setBeneficios(existing.beneficiosSociais || []);
        setParecerTecnico(existing.parecerTecnico || '');
        setModoCalculo(existing.membrosFamilia && existing.membrosFamilia.length > 0 ? 'automatico' : 'manual');
      } else {
        // Defaults for initial evaluation
        setMotivo('');
        setPrioridade('Moderada');
        setRendaPerCapitaManual(350);
        setTipoMoradia('Alugada');
        setBeneficios(['Bolsa Família']);
        setParecerTecnico('Recomendação de inclusão no programa de fornecimento de cestas de alimentos para apoio à permanência socioeducativa.');
        setMembros([
          { id: 'm-init-1', nome: `${atendido.nomeCompleto} (Atendido)`, parentesco: 'Jovem Atendido', idade: 17, ocupacao: 'Estudante CAMP', renda: 0 },
          { id: 'm-init-2', nome: 'Responsável Familiar', parentesco: 'Mãe/Pai', idade: 42, ocupacao: 'Autônomo', renda: 1200 }
        ]);
        setModoCalculo('automatico');
      }
    }
  }, [isOpen, atendido]);

  if (!isOpen || !atendido) return null;

  // Totais calculados
  const totalRendaFamiliar = membros.reduce((acc, m) => acc + (Number(m.renda) || 0), 0);
  const totalMembros = Math.max(1, membros.length);
  const rendaPerCapitaCalculada = Number((totalRendaFamiliar / totalMembros).toFixed(2));
  const rendaPerCapitaFinal = modoCalculo === 'automatico' ? rendaPerCapitaCalculada : rendaPerCapitaManual;

  const handleAddMembro = () => {
    if (!novoMembroNome.trim()) return;
    const novo: MembroFamiliar = {
      id: `m-${Date.now()}`,
      nome: novoMembroNome.trim(),
      parentesco: novoMembroParentesco,
      idade: parseInt(novoMembroIdade) || 0,
      ocupacao: novoMembroOcupacao.trim(),
      renda: parseFloat(novoMembroRenda) || 0
    };
    setMembros([...membros, novo]);
    setNovoMembroNome('');
    setNovoMembroRenda('0');
  };

  const handleRemoveMembro = (id: string) => {
    setMembros(membros.filter(m => m.id !== id));
  };

  const handleToggleBeneficio = (ben: string) => {
    if (beneficios.includes(ben)) {
      setBeneficios(beneficios.filter(b => b !== ben));
    } else {
      setBeneficios([...beneficios, ben]);
    }
  };

  const handleAddCustomBeneficio = (e: React.FormEvent) => {
    e.preventDefault();
    if (novoBeneficio.trim() && !beneficios.includes(novoBeneficio.trim())) {
      setBeneficios([...beneficios, novoBeneficio.trim()]);
      setNovoBeneficio('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!motivo.trim()) {
      alert('Por favor, descreva o motivo para o recebimento da cesta de alimentos.');
      return;
    }

    const payload: Partial<AvaliacaoSocial> = {
      motivoReceberCesta: motivo.trim(),
      prioridade,
      rendaPerCapita: rendaPerCapitaFinal,
      rendaFamiliarTotal: totalRendaFamiliar,
      quantidadeMembrosFamilia: totalMembros,
      membrosFamilia: membros,
      tipoMoradia,
      beneficiosSociais: beneficios,
      parecerTecnico: parecerTecnico.trim()
    };

    storageService.saveAvaliacaoSocial(atendido.id, payload);
    onSave();
    onClose();
  };

  const now = new Date();
  const dataHoraAtual = `${now.toLocaleDateString('pt-BR')} às ${now.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-900 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <HeartHandshake className="w-5 h-5 text-blue-200" />
            <div>
              <h3 className="font-bold text-base font-display">
                Módulo 2: Avaliação Socioeconômica e Parecer
              </h3>
              <p className="text-xs text-blue-200">
                Atendido(a): <strong className="text-white">{atendido.nomeCompleto}</strong> • CPF: {atendido.cpf}
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-blue-200 hover:text-white hover:bg-blue-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Auto Audit Info Banner */}
        <div className="bg-blue-50 border-b border-blue-100 px-6 py-2.5 flex flex-wrap items-center justify-between text-xs text-blue-900 gap-2">
          <div className="flex items-center gap-1.5 font-medium">
            <UserCheck className="w-4 h-4 text-blue-700" />
            <span>Responsável pelo Registro: <strong>{currentUser.nome}</strong> ({currentUser.cargo})</span>
          </div>
          <div className="flex items-center gap-1.5 text-blue-700 font-mono text-[11px]">
            <Clock className="w-3.5 h-3.5" />
            <span>{dataHoraAtual} (Registro Automático)</span>
          </div>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          
          {/* Section 1: Motivo para Receber a Cesta (Texto Longo) */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center gap-1.5">
                <span>Motivo para Receber a Cesta de Alimentos *</span>
              </label>
              <span className="text-[11px] text-slate-400 font-mono">
                {motivo.length} caracteres
              </span>
            </div>
            <p className="text-xs text-slate-500 mb-2">
              Descreva detalhadamente a situação de vulnerabilidade, contexto familiar, emprego/renda e justificativa técnica para o fornecimento continuado ou emergencial da cesta.
            </p>
            <textarea
              required
              rows={4}
              value={motivo}
              onChange={e => setMotivo(e.target.value)}
              placeholder="Ex: Família monoparental com 4 dependentes menores de idade. A genitora atua como diarista informal com renda irregular. Apresenta vulnerabilidade alimentar moderada a grave e risco de evasão do jovem por falta de recursos..."
              className="w-full px-3.5 py-2.5 text-xs text-slate-800 border border-slate-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden leading-relaxed"
            />
          </div>

          {/* Section 2: Prioridade Social (Moderada / Alta) */}
          <div>
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider mb-2">
              Grau de Prioridade Social *
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              
              {/* Prioridade Moderada */}
              <label className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                prioridade === 'Moderada' 
                  ? 'border-amber-500 bg-amber-50/50 shadow-xs' 
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}>
                <input
                  type="radio"
                  name="prioridade"
                  value="Moderada"
                  checked={prioridade === 'Moderada'}
                  onChange={() => setPrioridade('Moderada')}
                  className="mt-0.5 text-amber-600 focus:ring-amber-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-amber-900">Prioridade Moderada</span>
                    <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-semibold">
                      Suporte Regular
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                    Vulnerabilidade socioeconômica parcial ou temporária. Família necessita de apoio para garantir segurança alimentar e assiduidade nos cursos.
                  </p>
                </div>
              </label>

              {/* Prioridade Alta */}
              <label className={`flex items-start gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                prioridade === 'Alta' 
                  ? 'border-red-500 bg-red-50/50 shadow-xs' 
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}>
                <input
                  type="radio"
                  name="prioridade"
                  value="Alta"
                  checked={prioridade === 'Alta'}
                  onChange={() => setPrioridade('Alta')}
                  className="mt-0.5 text-red-600 focus:ring-red-500"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-red-900">Prioridade Alta</span>
                    <span className="text-[10px] bg-red-100 text-red-800 px-2 py-0.5 rounded-md font-semibold">
                      Urgência Crítica
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-1 leading-snug">
                    Extrema vulnerabilidade, desemprego severo, ausência total de renda ou presença de membros acamados/comorbidades (Renda &lt; R$ 300,00).
                  </p>
                </div>
              </label>

            </div>
          </div>

          {/* Section 3: Renda Per Capita em Reais (R$) & Membros Familiares */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-700" />
                <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                  Cálculo de Renda Familiar e Per Capita (R$)
                </h4>
              </div>

              {/* Toggle de cálculo */}
              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setModoCalculo('automatico')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    modoCalculo === 'automatico'
                      ? 'bg-blue-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Calculador Dinâmico
                </button>
                <button
                  type="button"
                  onClick={() => setModoCalculo('manual')}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-colors ${
                    modoCalculo === 'manual'
                      ? 'bg-blue-900 text-white'
                      : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  Informar Valor Direto
                </button>
              </div>
            </div>

            {/* Quadro de Destaque da Renda Per Capita */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <p className="text-[11px] text-slate-500 font-medium">Renda Total da Família</p>
                <p className="text-base font-extrabold text-slate-800 mt-0.5">
                  R$ {totalRendaFamiliar.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="bg-white p-3 rounded-lg border border-slate-200">
                <p className="text-[11px] text-slate-500 font-medium">Membros no Domicílio</p>
                <p className="text-base font-extrabold text-slate-800 mt-0.5">
                  {totalMembros} pessoa{totalMembros > 1 ? 's' : ''}
                </p>
              </div>
              <div className="bg-emerald-50 p-3 rounded-lg border border-emerald-200">
                <p className="text-[11px] text-emerald-800 font-bold">Renda Per Capita (R$)</p>
                <div className="flex items-center gap-1 mt-0.5">
                  <span className="text-lg font-black text-emerald-900">
                    R$ {rendaPerCapitaFinal.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </span>
                  {rendaPerCapitaFinal <= 250 && (
                    <span className="text-[10px] bg-red-100 text-red-800 font-bold px-1.5 py-0.5 rounded">
                      Extrema Pobreza
                    </span>
                  )}
                </div>
              </div>
            </div>

            {modoCalculo === 'manual' ? (
              <div className="pt-2">
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Digitar Valor da Renda Per Capita (R$)
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={rendaPerCapitaManual}
                  onChange={e => setRendaPerCapitaManual(parseFloat(e.target.value) || 0)}
                  placeholder="Ex: 350.00"
                  className="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  Exemplos: R$ 100,00 | R$ 350,00 | R$ 800,00
                </p>
              </div>
            ) : (
              /* Tabela de Membros */
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                  <span>Composição Familiar Cadastrada:</span>
                </div>

                <div className="max-h-40 overflow-y-auto space-y-1.5">
                  {membros.map(m => (
                    <div key={m.id} className="flex items-center justify-between p-2 bg-white rounded-lg border border-slate-200 text-xs">
                      <div>
                        <span className="font-bold text-slate-800">{m.nome}</span>
                        <span className="text-slate-500 ml-1.5">({m.parentesco}, {m.idade} anos)</span>
                        <p className="text-[11px] text-slate-400">{m.ocupacao || 'Sem ocupação formal'}</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="font-mono font-bold text-slate-800">
                          R$ {m.renda.toFixed(2)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveMembro(m.id)}
                          className="p-1 text-slate-400 hover:text-red-600 transition-colors"
                          title="Remover familiar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Adicionar Novo Familiar */}
                <div className="p-2.5 bg-slate-100/80 rounded-lg grid grid-cols-1 sm:grid-cols-5 gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Nome do familiar"
                    value={novoMembroNome}
                    onChange={e => setNovoMembroNome(e.target.value)}
                    className="sm:col-span-2 px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-hidden text-xs"
                  />
                  <input
                    type="text"
                    placeholder="Parentesco (Mãe, Irmão)"
                    value={novoMembroParentesco}
                    onChange={e => setNovoMembroParentesco(e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-hidden text-xs"
                  />
                  <input
                    type="number"
                    placeholder="Renda R$"
                    value={novoMembroRenda}
                    onChange={e => setNovoMembroRenda(e.target.value)}
                    className="px-2.5 py-1.5 bg-white border border-slate-300 rounded-md outline-hidden text-xs font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleAddMembro}
                    className="flex items-center justify-center gap-1 px-3 py-1.5 bg-blue-900 hover:bg-blue-800 text-white rounded-md font-semibold text-xs transition-colors"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Adicionar</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Section 4: Moradia e Benefícios Sociais */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Situação da Moradia</label>
              <select
                value={tipoMoradia}
                onChange={e => setTipoMoradia(e.target.value as any)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
              >
                <option value="Alugada">Alugada</option>
                <option value="Própria">Própria</option>
                <option value="Cedida">Cedida por familiares/terceiros</option>
                <option value="Área de Risco">Área de Risco / Ocupação</option>
                <option value="Outro">Outro</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">Benefícios Sociais Recebidos</label>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {['Bolsa Família', 'BPC / LOAS', 'Vale Gás', 'Tarifa Social Luz/Água'].map(b => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => handleToggleBeneficio(b)}
                    className={`px-2 py-1 rounded-md text-[11px] font-medium border transition-colors ${
                      beneficios.includes(b)
                        ? 'bg-blue-100 text-blue-900 border-blue-300 font-semibold'
                        : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                    }`}
                  >
                    {beneficios.includes(b) ? '✓ ' : '+ '} {b}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Parecer Técnico */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Parecer Técnico Social / Recomendações
            </label>
            <textarea
              rows={2}
              value={parecerTecnico}
              onChange={e => setParecerTecnico(e.target.value)}
              placeholder="Parecer da equipe técnica para deliberação da concessão..."
              className="w-full px-3 py-2 text-xs text-slate-800 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
            />
          </div>

          {/* Footer Buttons */}
          <div className="pt-4 border-t border-slate-200 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 rounded-lg border border-slate-300 hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-xs font-bold text-white bg-blue-900 hover:bg-blue-800 rounded-lg shadow-sm transition-colors flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Salvar Avaliação Social</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
