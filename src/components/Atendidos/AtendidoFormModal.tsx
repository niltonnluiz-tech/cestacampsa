import React, { useState, useEffect } from 'react';
import { X, UserPlus, Save, AlertCircle, Building2, BookOpen, UserCheck, MapPin, Phone, Mail, User, Camera, Upload } from 'lucide-react';
import { Atendido, Colaborador, ProgramaEducacional, TurmaSala, PeriodoCurso, ProgramaParticipante } from '../../types';
import { storageService } from '../../services/storageService';

interface AtendidoFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: () => void;
  atendidoToEdit?: Atendido | null;
}

export const AtendidoFormModal: React.FC<AtendidoFormModalProps> = ({
  isOpen,
  onClose,
  onSave,
  atendidoToEdit
}) => {
  const [colaboradores, setColaboradores] = useState<Colaborador[]>([]);
  const [programas, setProgramas] = useState<ProgramaEducacional[]>([]);
  const [turmas, setTurmas] = useState<TurmaSala[]>([]);

  // Form State
  const [nomeCompleto, setNomeCompleto] = useState('');
  const [cpf, setCpf] = useState('');
  const [dataNascimento, setDataNascimento] = useState('');
  const [telefone, setTelefone] = useState('');
  const [email, setEmail] = useState('');
  const [fotoUrl, setFotoUrl] = useState('');
  
  // Endereço
  const [logradouro, setLogradouro] = useState('');
  const [numero, setNumero] = useState('');
  const [complemento, setComplemento] = useState('');
  const [bairro, setBairro] = useState('');
  const [cep, setCep] = useState('');
  const [cidade, setCidade] = useState('Santo André');
  const [uf, setUf] = useState('SP');

  // Educacional
  const [programa, setPrograma] = useState<ProgramaParticipante>('Preparatório');
  const [turmaSala, setTurmaSala] = useState('');
  const [periodo, setPeriodo] = useState<PeriodoCurso>('Manhã');

  // Indicação
  const [colaboradorId, setColaboradorId] = useState('');
  const [status, setStatus] = useState<'Ativo' | 'Em Análise' | 'Desligado'>('Ativo');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setColaboradores(storageService.getColaboradores().filter(c => c.ativo));
      setProgramas(storageService.getProgramas().filter(p => p.ativo));
      setTurmas(storageService.getTurmas().filter(t => t.ativo));

      if (atendidoToEdit) {
        setNomeCompleto(atendidoToEdit.nomeCompleto);
        setCpf(atendidoToEdit.cpf);
        setDataNascimento(atendidoToEdit.dataNascimento);
        setTelefone(atendidoToEdit.telefone);
        setEmail(atendidoToEdit.email || '');
        setFotoUrl(atendidoToEdit.fotoUrl || '');
        setLogradouro(atendidoToEdit.endereco.logradouro);
        setNumero(atendidoToEdit.endereco.numero);
        setComplemento(atendidoToEdit.endereco.complemento || '');
        setBairro(atendidoToEdit.endereco.bairro);
        setCep(atendidoToEdit.endereco.cep);
        setCidade(atendidoToEdit.endereco.cidade);
        setUf(atendidoToEdit.endereco.uf);
        setPrograma(atendidoToEdit.programaParticipante);
        setTurmaSala(atendidoToEdit.turmaSala);
        setPeriodo(atendidoToEdit.periodo);
        setColaboradorId(atendidoToEdit.colaboradorIndicouId);
        setStatus(atendidoToEdit.status as any);
      } else {
        // Defaults
        setNomeCompleto('');
        setCpf('');
        setDataNascimento('2008-01-01');
        setTelefone('(11) 9');
        setEmail('');
        setFotoUrl('');
        setLogradouro('');
        setNumero('');
        setComplemento('');
        setBairro('');
        setCep('09');
        setCidade('Santo André');
        setUf('SP');
        setPrograma('Preparatório');
        setTurmaSala('Turma Preparatório 01 - Manhã');
        setPeriodo('Manhã');
        setColaboradorId(colaboradores[0]?.id || '');
        setStatus('Ativo');
      }
      setErrorMsg('');
    }
  }, [isOpen, atendidoToEdit]);

  if (!isOpen) return null;

  // Mask CPF
  const handleCpfChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length <= 11) {
      val = val.replace(/(\d{3})(\d)/, '$1.$2');
      val = val.replace(/(\d{3})(\d)/, '$1.$2');
      val = val.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
      setCpf(val);
    }
  };

  // Mask CEP
  const handleCepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, '');
    if (val.length <= 8) {
      val = val.replace(/(\d{5})(\d)/, '$1-$2');
      setCep(val);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFotoUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomeCompleto.trim() || !cpf.trim()) {
      setErrorMsg('Por favor, preencha o Nome Completo e o CPF.');
      return;
    }

    const selectedColab = colaboradores.find(c => c.id === colaboradorId);

    const payload: Atendido = {
      id: atendidoToEdit?.id || `atend-${Date.now()}`,
      nomeCompleto: nomeCompleto.trim(),
      cpf: cpf.trim(),
      dataNascimento,
      telefone: telefone.trim(),
      email: email.trim(),
      endereco: {
        logradouro: logradouro.trim(),
        numero: numero.trim(),
        complemento: complemento.trim(),
        bairro: bairro.trim(),
        cidade: cidade.trim(),
        uf: uf.trim(),
        cep: cep.trim()
      },
      dataCadastro: atendidoToEdit?.dataCadastro || new Date().toISOString().slice(0, 10),
      status,
      programaParticipante: programa,
      turmaSala: turmaSala.trim() || 'Turma Geral',
      periodo,
      colaboradorIndicouId: colaboradorId || (colaboradores[0]?.id || 'colab-1'),
      colaboradorIndicouNome: selectedColab?.nome || 'Prof. Roberto Silveira',
      colaboradorIndicouCargo: selectedColab?.cargo || 'Instrutor',
      fotoUrl: fotoUrl.trim() || atendidoToEdit?.fotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
      avaliacaoSocial: atendidoToEdit?.avaliacaoSocial,
      totalDoacoesRecebidas: atendidoToEdit?.totalDoacoesRecebidas || 0,
      ultimaDoacaoData: atendidoToEdit?.ultimaDoacaoData,
      proximaDoacaoData: atendidoToEdit?.proximaDoacaoData
    };

    storageService.saveAtendido(payload, !atendidoToEdit);
    onSave();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="bg-blue-900 px-6 py-4 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <UserPlus className="w-5 h-5 text-blue-200" />
            <div>
              <h3 className="font-bold text-base font-display">
                {atendidoToEdit ? 'Editar Cadastro do Atendido' : 'Cadastrar Novo Atendido'}
              </h3>
              <p className="text-xs text-blue-200">
                CAMP Santo André • Módulo 1 (Dados Pessoais, Foto e Indicação)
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6 max-h-[80vh] overflow-y-auto">
          {errorMsg && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-800 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Section 1: Dados Pessoais & Foto */}
          <div>
            <div className="flex items-center gap-2 pb-2 mb-3 border-b border-slate-200">
              <User className="w-4 h-4 text-blue-700" />
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                1. Dados Pessoais e Foto do Atendido
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs items-center mb-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="flex items-center gap-3">
                <img
                  src={fotoUrl || 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150'}
                  alt="Preview"
                  className="w-16 h-16 rounded-xl object-cover ring-2 ring-blue-900/20 shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <p className="font-bold text-slate-800">Foto do Jovem</p>
                  <p className="text-[11px] text-slate-500">Envie um arquivo ou informe a URL</p>
                </div>
              </div>

              <div className="sm:col-span-2 space-y-2">
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Fazer Upload de Imagem</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-900 hover:file:bg-blue-100 cursor-pointer"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700 mb-1">Ou cole a URL da Foto</label>
                  <input
                    type="text"
                    value={fotoUrl}
                    onChange={e => setFotoUrl(e.target.value)}
                    placeholder="https://exemplo.com/foto.jpg"
                    className="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Nome Completo *</label>
                <input
                  type="text"
                  required
                  value={nomeCompleto}
                  onChange={e => setNomeCompleto(e.target.value)}
                  placeholder="Ex: Gabriel Henrique dos Santos"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">CPF *</label>
                <input
                  type="text"
                  required
                  value={cpf}
                  onChange={handleCpfChange}
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Data de Nascimento</label>
                <input
                  type="date"
                  required
                  value={dataNascimento}
                  onChange={e => setDataNascimento(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Telefone / WhatsApp *</label>
                <input
                  type="text"
                  required
                  value={telefone}
                  onChange={e => setTelefone(e.target.value)}
                  placeholder="(11) 98765-4321"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">E-mail</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="jovem@exemplo.com"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Endereço Completo */}
          <div>
            <div className="flex items-center gap-2 pb-2 mb-3 border-b border-slate-200">
              <MapPin className="w-4 h-4 text-blue-700" />
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                2. Endereço Residencial
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Logradouro (Rua / Av.) *</label>
                <input
                  type="text"
                  required
                  value={logradouro}
                  onChange={e => setLogradouro(e.target.value)}
                  placeholder="Ex: Rua das Oliveiras"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Número *</label>
                <input
                  type="text"
                  required
                  value={numero}
                  onChange={e => setNumero(e.target.value)}
                  placeholder="245"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Complemento</label>
                <input
                  type="text"
                  value={complemento}
                  onChange={e => setComplemento(e.target.value)}
                  placeholder="Casa 2, Apto 12"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Bairro *</label>
                <input
                  type="text"
                  required
                  value={bairro}
                  onChange={e => setBairro(e.target.value)}
                  placeholder="Vila Luzita, Utinga"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">CEP *</label>
                <input
                  type="text"
                  required
                  value={cep}
                  onChange={handleCepChange}
                  placeholder="09170-340"
                  maxLength={9}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Cidade</label>
                <input
                  type="text"
                  required
                  value={cidade}
                  onChange={e => setCidade(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">UF</label>
                <input
                  type="text"
                  required
                  value={uf}
                  maxLength={2}
                  onChange={e => setUf(e.target.value.toUpperCase())}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Dados Educacionais & Indicação */}
          <div>
            <div className="flex items-center gap-2 pb-2 mb-3 border-b border-slate-200">
              <BookOpen className="w-4 h-4 text-blue-700" />
              <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wider">
                3. Dados Educacionais & Indicação Interna
              </h4>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              
              {/* Programa */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Programa Participante *</label>
                <select
                  value={programa}
                  onChange={e => setPrograma(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
                >
                  {programas.map(p => (
                    <option key={p.id} value={p.nome}>{p.nome}</option>
                  ))}
                  <option value="Preparatório">Preparatório</option>
                  <option value="Aprendizagem">Aprendizagem</option>
                </select>
                <p className="text-[10px] text-slate-400 mt-1">
                  Preparatório ou Aprendizagem
                </p>
              </div>

              {/* Turma / Sala */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Turma / Sala *</label>
                <input
                  type="text"
                  required
                  value={turmaSala}
                  onChange={e => setTurmaSala(e.target.value)}
                  placeholder="Ex: Turma Preparatório 01 - Sala 02"
                  list="turmas-list"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden"
                />
                <datalist id="turmas-list">
                  {turmas.map(t => (
                    <option key={t.id} value={t.nome} />
                  ))}
                </datalist>
                <p className="text-[10px] text-slate-400 mt-1">
                  Cadastro livre pelo administrador
                </p>
              </div>

              {/* Período */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Período / Turno *</label>
                <select
                  value={periodo}
                  onChange={e => setPeriodo(e.target.value as PeriodoCurso)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
                >
                  <option value="Manhã">Manhã</option>
                  <option value="Tarde">Tarde</option>
                  <option value="Integral">Integral</option>
                </select>
              </div>

              {/* Indicação Colaborador */}
              <div className="sm:col-span-2">
                <label className="block font-semibold text-slate-700 mb-1">Colaborador que Indicou *</label>
                <select
                  value={colaboradorId}
                  onChange={e => setColaboradorId(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white font-medium text-slate-800"
                >
                  {colaboradores.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.nome} — {c.cargo} ({c.setor})
                    </option>
                  ))}
                </select>
                <p className="text-[10px] text-slate-400 mt-1">
                  Busca automática nos colaboradores cadastrados na entidade.
                </p>
              </div>

              {/* Status */}
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Status Cadastral</label>
                <select
                  value={status}
                  onChange={e => setStatus(e.target.value as any)}
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-hidden bg-white"
                >
                  <option value="Ativo">Ativo</option>
                  <option value="Em Análise">Em Análise</option>
                  <option value="Desligado">Desligado</option>
                </select>
              </div>

            </div>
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
              <span>Salvar Cadastro</span>
            </button>
          </div>
        </form>

      </div>
    </div>
  );
};
