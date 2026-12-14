import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { Atendido, DoacaoCesta, AcompanhamentoRegistro, Usuario, IndicadoresDashboard } from '../types';

export class PdfReportService {
  private static addHeader(doc: jsPDF, title: string, subtitle: string, usuario: Usuario) {
    const pageWidth = doc.internal.pageSize.getWidth();

    // Top Header Banner
    doc.setFillColor(30, 58, 138); // Dark Navy Blue (#1e3a8a)
    doc.rect(0, 0, pageWidth, 28, 'F');

    // Title and Institution
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text('CAMP SANTO ANDRÉ', 14, 12);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Centro de Formação e Apoio Socioeducativo | CNPJ: 44.382.910/0001-85', 14, 18);
    doc.text('Rua Santo André, 540 - Centro, Santo André - SP | Tel: (11) 4433-2200', 14, 23);

    // Document Subject Badge
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.text('SIGECA - SISTEMA SOCIAL', pageWidth - 14, 13, { align: 'right' });
    doc.setFontSize(8);
    doc.setFont('helvetica', 'normal');
    doc.text(`Emissão: ${new Date().toLocaleString('pt-BR')}`, pageWidth - 14, 19, { align: 'right' });
    doc.text(`Emissor: ${usuario.nome} (${usuario.cargo})`, pageWidth - 14, 24, { align: 'right' });

    // Section Title
    doc.setTextColor(30, 41, 59);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(14);
    doc.text(title, 14, 38);

    if (subtitle) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(100, 116, 139);
      doc.text(subtitle, 14, 44);
    }

    // Divider line
    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.5);
    doc.line(14, 47, pageWidth - 14, 47);
  }

  private static addFooter(doc: jsPDF) {
    const pageCount = (doc as any).internal.getNumberOfPages();
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i);
      doc.setDrawColor(226, 232, 240);
      doc.setLineWidth(0.5);
      doc.line(14, pageHeight - 15, pageWidth - 14, pageHeight - 15);

      doc.setFontSize(8);
      doc.setTextColor(148, 163, 184);
      doc.setFont('helvetica', 'normal');
      doc.text('CAMP Santo André - Documento de Controle Interno e Avaliação Social (LGPD Protegido)', 14, pageHeight - 9);
      doc.text(`Página ${i} de ${pageCount}`, pageWidth - 14, pageHeight - 9, { align: 'right' });
    }
  }

  // 1. Relatório de Lista Completa de Atendidos
  static gerarRelatorioAtendidos(atendidos: Atendido[], usuario: Usuario, filtroDesc: string = 'Todos os Registros') {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    this.addHeader(doc, 'RELATÓRIO GERAL DE ATENDIDOS - CESTAS DE ALIMENTOS', `Critério: ${filtroDesc} | Total de Registros: ${atendidos.length}`, usuario);

    const rows = atendidos.map(a => [
      a.nomeCompleto,
      a.cpf,
      a.programaParticipante,
      a.turmaSala,
      a.periodo,
      a.avaliacaoSocial?.prioridade || 'Não avaliado',
      a.avaliacaoSocial?.rendaPerCapita ? `R$ ${a.avaliacaoSocial.rendaPerCapita.toFixed(2)}` : 'R$ 0,00',
      a.status,
      a.totalDoacoesRecebidas || 0,
      a.colaboradorIndicouNome || 'Direto'
    ]);

    autoTable(doc, {
      startY: 52,
      head: [['Nome Completo', 'CPF', 'Programa', 'Turma / Sala', 'Turno', 'Prioridade', 'Renda P/C', 'Status', 'Cestas', 'Indicação']],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [30, 58, 138], textColor: 255, fontStyle: 'bold', fontSize: 8 },
      bodyStyles: { fontSize: 8, textColor: [30, 41, 59] },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: 14, right: 14, bottom: 20 },
      didParseCell: function(data) {
        if (data.section === 'body' && data.column.index === 5) {
          if (data.cell.raw === 'Alta') {
            data.cell.styles.textColor = [185, 28, 28]; // Red
            data.cell.styles.fontStyle = 'bold';
          } else if (data.cell.raw === 'Moderada') {
            data.cell.styles.textColor = [194, 65, 12]; // Orange
          }
        }
      }
    });

    this.addFooter(doc);
    doc.save(`CAMP_Relatorio_Atendidos_${new Date().toISOString().slice(0, 10)}.pdf`);
  }

  // 2. Ficha Individual do Atendido (Dossiê Completo)
  static gerarFichaIndividual(atendido: Atendido, acompanhamentos: AcompanhamentoRegistro[], doacoes: DoacaoCesta[], usuario: Usuario) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    this.addHeader(doc, 'DOSSIÊ SOCIOFAMILIAR INDIVIDUAL DO ATENDIDO', `Protocolo Social Nº: ${atendido.id.toUpperCase()} | Cadastro: ${atendido.dataCadastro}`, usuario);

    let currentY = 52;

    // Box 1: Dados Pessoais e Educacionais
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(14, currentY, pageWidth - 28, 42, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text('1. DADOS PESSOAIS E VÍNCULO PEDAGÓGICO', 18, currentY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(`Nome Completo: ${atendido.nomeCompleto}`, 18, currentY + 14);
    doc.text(`CPF: ${atendido.cpf}`, 18, currentY + 20);
    doc.text(`Data Nasc.: ${atendido.dataNascimento}`, 80, currentY + 20);
    doc.text(`Telefone: ${atendido.telefone}`, 130, currentY + 20);
    doc.text(`E-mail: ${atendido.email}`, 18, currentY + 26);
    doc.text(`Endereço: ${atendido.endereco.logradouro}, nº ${atendido.endereco.numero} - ${atendido.endereco.bairro}, ${atendido.endereco.cidade}/${atendido.endereco.uf} (CEP: ${atendido.endereco.cep})`, 18, currentY + 32);
    doc.text(`Programa: ${atendido.programaParticipante} | Turma: ${atendido.turmaSala} | Turno: ${atendido.periodo}`, 18, currentY + 38);

    currentY += 46;

    // Box 2: Avaliação Social e Renda
    const aval = atendido.avaliacaoSocial;
    doc.setFillColor(241, 245, 249);
    doc.roundedRect(14, currentY, pageWidth - 28, 48, 2, 2, 'F');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text('2. PARECER E DIAGNÓSTICO SOCIOECONÔMICO', 18, currentY + 7);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(`Prioridade Social: ${aval?.prioridade || 'Não definida'}`, 18, currentY + 14);
    doc.text(`Renda Per Capita: R$ ${aval?.rendaPerCapita.toFixed(2) || '0,00'}`, 80, currentY + 14);
    doc.text(`Renda Total Familiar: R$ ${aval?.rendaFamiliarTotal.toFixed(2) || '0,00'} (${aval?.quantidadeMembrosFamilia || 1} membros)`, 130, currentY + 14);
    doc.text(`Avaliador Responsável: ${aval?.usuarioCadastroNome || 'Não registrado'} em ${aval?.dataHora || '-'}`, 18, currentY + 20);
    
    // Motivo box
    doc.setFont('helvetica', 'bold');
    doc.text('Motivo para Recebimento da Cesta:', 18, currentY + 26);
    doc.setFont('helvetica', 'normal');
    const splitMotivo = doc.splitTextToSize(aval?.motivoReceberCesta || 'Nenhum motivo detalhado cadastrado.', pageWidth - 36);
    doc.text(splitMotivo, 18, currentY + 31);

    currentY += 52;

    // Box 3: Composição Familiar
    if (aval && aval.membrosFamilia && aval.membrosFamilia.length > 0) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(30, 58, 138);
      doc.text('3. COMPOSIÇÃO DO NÚCLEO FAMILIAR', 14, currentY + 4);

      const membrosData = aval.membrosFamilia.map(m => [
        m.nome,
        m.parentesco,
        `${m.idade} anos`,
        m.ocupacao,
        `R$ ${m.renda.toFixed(2)}`
      ]);

      autoTable(doc, {
        startY: currentY + 7,
        head: [['Nome Familiar', 'Parentesco', 'Idade', 'Ocupação / Atividade', 'Renda (R$)']],
        body: membrosData,
        theme: 'striped',
        headStyles: { fillColor: [51, 65, 85], fontSize: 8 },
        bodyStyles: { fontSize: 8 },
        margin: { left: 14, right: 14 }
      });

      currentY = (doc as any).lastAutoTable.finalY + 8;
    }

    // Box 4: Histórico de Acompanhamentos Sociais
    const atAcomps = acompanhamentos.filter(ac => ac.atendidoId === atendido.id);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text(`4. HISTÓRICO DE ACOMPANHAMENTOS SOCIAIS (${atAcomps.length} registros)`, 14, currentY + 4);

    if (atAcomps.length > 0) {
      const acompRows = atAcomps.map(ac => [
        ac.dataHora,
        ac.profissionalResponsavel,
        ac.tipo,
        ac.titulo,
        ac.encaminhamentoPara || '-'
      ]);

      autoTable(doc, {
        startY: currentY + 7,
        head: [['Data / Hora', 'Profissional', 'Tipo', 'Assunto / Resumo', 'Encaminhamento']],
        body: acompRows,
        theme: 'grid',
        headStyles: { fillColor: [71, 85, 105], fontSize: 8 },
        bodyStyles: { fontSize: 7.5 },
        margin: { left: 14, right: 14 }
      });

      currentY = (doc as any).lastAutoTable.finalY + 8;
    } else {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8.5);
      doc.setTextColor(148, 163, 184);
      doc.text('Nenhum registro de acompanhamento inserido até o momento.', 14, currentY + 11);
      currentY += 16;
    }

    // Box 5: Histórico de Doações
    const atDoacoes = doacoes.filter(d => d.atendidoId === atendido.id);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text(`5. HISTÓRICO DE CESTAS DE ALIMENTOS (${atDoacoes.length} registros)`, 14, currentY + 4);

    if (atDoacoes.length > 0) {
      const doaRows = atDoacoes.map(d => [
        d.reciboCodigo,
        d.dataDoacao,
        d.tipoCestaNome,
        `${d.quantidade} un.`,
        d.status,
        d.responsavelEntrega
      ]);

      autoTable(doc, {
        startY: currentY + 7,
        head: [['Recibo Nº', 'Data', 'Tipo de Cesta', 'Qtd', 'Status', 'Responsável Entrega']],
        body: doaRows,
        theme: 'grid',
        headStyles: { fillColor: [30, 58, 138], fontSize: 8 },
        bodyStyles: { fontSize: 7.5 },
        margin: { left: 14, right: 14 }
      });

      currentY = (doc as any).lastAutoTable.finalY + 12;
    }

    // Assinaturas
    if (currentY > 240) {
      doc.addPage();
      currentY = 40;
    }

    doc.setDrawColor(148, 163, 184);
    doc.line(20, currentY + 20, 85, currentY + 20);
    doc.line(115, currentY + 20, 180, currentY + 20);

    doc.setFontSize(7.5);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(71, 85, 105);
    doc.text('Assistente Social / Responsável Técnico', 52, currentY + 25, { align: 'center' });
    doc.text('Assinatura do Atendido / Responsável', 147, currentY + 25, { align: 'center' });

    this.addFooter(doc);
    doc.save(`CAMP_Ficha_Individual_${atendido.nomeCompleto.replace(/\s+/g, '_')}.pdf`);
  }

  // 3. Relatório de Doações por Período
  static gerarRelatorioDoacoes(doacoes: DoacaoCesta[], usuario: Usuario, filtroNome: string = 'Geral') {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    this.addHeader(doc, 'RELATÓRIO DE DISTRIBUIÇÃO DE CESTAS DE ALIMENTOS', `Filtro: ${filtroNome} | Total de Cestas: ${doacoes.reduce((a, b) => a + b.quantidade, 0)}`, usuario);

    const rows = doacoes.map(d => [
      d.reciboCodigo,
      d.dataDoacao,
      d.atendidoNome,
      d.atendidoPrograma,
      d.tipoCestaNome,
      `${d.quantidade}`,
      d.status,
      d.responsavelEntrega
    ]);

    autoTable(doc, {
      startY: 52,
      head: [['Recibo', 'Data', 'Atendido(a)', 'Programa', 'Tipo da Cesta', 'Qtd', 'Status', 'Entregador']],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [30, 58, 138], fontSize: 8 },
      bodyStyles: { fontSize: 7.5 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      margin: { left: 14, right: 14 }
    });

    this.addFooter(doc);
    doc.save(`CAMP_Relatorio_Doacoes_${new Date().toISOString().slice(0, 10)}.pdf`);
  }

  // 4. Relatório Histórico de Acompanhamentos Sociais
  static gerarRelatorioAcompanhamentos(acompanhamentos: AcompanhamentoRegistro[], usuario: Usuario, profissionalFiltro?: string) {
    const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
    const subtitle = profissionalFiltro ? `Histórico de Registros do(a) Profissional: ${profissionalFiltro}` : 'Histórico Geral de Acompanhamentos e Atendimentos Sociais';
    this.addHeader(doc, 'RELATÓRIO SOCIAL E HISTÓRICO DE ATENDIMENTOS', subtitle, usuario);

    const rows = acompanhamentos.map(ac => [
      ac.dataHora,
      ac.atendidoNome,
      ac.profissionalResponsavel,
      ac.tipo,
      ac.titulo,
      ac.descricao.length > 80 ? ac.descricao.substring(0, 80) + '...' : ac.descricao,
      ac.encaminhamentoPara || 'Nenhum'
    ]);

    autoTable(doc, {
      startY: 52,
      head: [['Data/Hora', 'Atendido(a)', 'Profissional', 'Tipo', 'Assunto', 'Síntese do Atendimento', 'Encaminhamento']],
      body: rows,
      theme: 'grid',
      headStyles: { fillColor: [30, 58, 138], fontSize: 8 },
      bodyStyles: { fontSize: 7.5 },
      columnStyles: {
        5: { cellWidth: 70 }
      },
      margin: { left: 14, right: 14 }
    });

    this.addFooter(doc);
    doc.save(`CAMP_Acompanhamentos_${profissionalFiltro || 'Geral'}_${new Date().toISOString().slice(0, 10)}.pdf`);
  }

  // 5. Relatório Executivo de Indicadores (Dashboard em PDF)
  static gerarRelatorioIndicadores(indicadores: IndicadoresDashboard, atendidos: Atendido[], doacoes: DoacaoCesta[], usuario: Usuario) {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();
    this.addHeader(doc, 'RELATÓRIO EXECUTIVO DE INDICADORES SOCIAIS', 'Consolidado Institucional de Gestão e Segurança Alimentar', usuario);

    let y = 54;

    // Resumo de KPIs em caixas
    const kpis = [
      { title: 'Total Atendidos', val: `${indicadores.totalAtendidos}` },
      { title: 'Cestas Entregues', val: `${indicadores.totalCestasEntregues}` },
      { title: 'Casos Alta Prioridade', val: `${indicadores.totalCasosAltos}` },
      { title: 'Média Renda Per Capita', val: `R$ ${indicadores.mediaRendaPerCapita.toFixed(2)}` }
    ];

    const boxWidth = (pageWidth - 28 - 9) / 4;
    kpis.forEach((kpi, idx) => {
      const bx = 14 + idx * (boxWidth + 3);
      doc.setFillColor(241, 245, 249);
      doc.roundedRect(bx, y, boxWidth, 24, 2, 2, 'F');
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.5);
      doc.setTextColor(100, 116, 139);
      doc.text(kpi.title, bx + boxWidth / 2, y + 8, { align: 'center' });
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(12);
      doc.setTextColor(30, 58, 138);
      doc.text(kpi.val, bx + boxWidth / 2, y + 18, { align: 'center' });
    });

    y += 34;

    // Tabela 1: Distribuição por Programa
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text('Distribuição de Jovens Atendidos por Programa', 14, y);

    const progData = [
      ['Programa Preparatório', `${atendidos.filter(a => a.programaParticipante === 'Preparatório').length}`, 'Capacitação inicial e cidadania'],
      ['Programa de Aprendizagem', `${atendidos.filter(a => a.programaParticipante === 'Aprendizagem').length}`, 'Inserção no mercado de trabalho (CLT)']
    ];

    autoTable(doc, {
      startY: y + 4,
      head: [['Programa Educacional', 'Qtd Atendidos', 'Objetivo Social']],
      body: progData,
      theme: 'striped',
      headStyles: { fillColor: [51, 65, 85], fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 }
    });

    y = (doc as any).lastAutoTable.finalY + 10;

    // Tabela 2: Resumo de Prioridades
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(30, 58, 138);
    doc.text('Classificação por Nível de Prioridade Social', 14, y);

    const prioData = [
      ['Alta Prioridade', `${indicadores.totalCasosAltos}`, 'Vulnerabilidade extrema, insegurança alimentar severa (Renda < R$ 300)'],
      ['Moderada Prioridade', `${indicadores.totalCasosModerados}`, 'Apoio pontual para manutenção dos estudos e qualificação']
    ];

    autoTable(doc, {
      startY: y + 4,
      head: [['Grau de Prioridade', 'Famílias Ativas', 'Critério Socioeconômico']],
      body: prioData,
      theme: 'grid',
      headStyles: { fillColor: [30, 58, 138], fontSize: 8 },
      bodyStyles: { fontSize: 8 },
      margin: { left: 14, right: 14 }
    });

    y = (doc as any).lastAutoTable.finalY + 12;

    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text('Dados gerados em conformidade com as diretrizes do Conselho Municipal dos Direitos da Criança e do Adolescente (CMDCA - Santo André).', 14, y);

    this.addFooter(doc);
    doc.save(`CAMP_Dashboard_Indicadores_${new Date().toISOString().slice(0, 10)}.pdf`);
  }
}
