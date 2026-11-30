/**
 * Parada Obrigatória – ponte entre o app de comandas e a planilha.
 * Cole este código em Extensões > Apps Script da planilha "Parada Obrigatória – Controle"
 * e publique em Implantar > Nova implantação > App da Web.
 */
const DIAS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

function doGet() {
  const ss = SpreadsheetApp.getActive();
  return resp({ ok: true, planilha: ss.getName(), estoque: lerEstoque(ss) });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const body = JSON.parse(e.postData.contents || '{}');
    const ss = SpreadsheetApp.getActive();
    const senha = ss.getRange('Config!B12').getDisplayValue().trim();
    if (String(body.senha || '').trim() !== senha) return resp({ ok: false, erro: 'Senha errada' });

    const tz = ss.getSpreadsheetTimeZone();
    const sh = ss.getSheetByName('Vendas');
    const apagadas = apagar(sh, body.apagar || []);

    const ult = sh.getLastRow();
    const ids = new Set(ult > 1 ? sh.getRange(2, 1, ult - 1, 1).getDisplayValues().map(r => r[0]) : []);
    const linhas = [];
    let novas = 0;
    (body.vendas || []).forEach(v => {
      const id = String(v.id);
      if (ids.has(id)) return;
      ids.add(id); novas++;
      const d = new Date(v.ts), f = new Date(v.feira || v.ts);
      const data = Utilities.formatDate(d, tz, 'dd/MM/yyyy');
      const hora = Number(Utilities.formatDate(d, tz, 'H'));
      const feira = Utilities.formatDate(f, tz, 'dd/MM/yyyy');
      const dia = DIAS[Number(Utilities.formatDate(new Date(d.getTime() - 6 * 3600e3), tz, 'u')) % 7];
      (v.itens || []).forEach(it => {
        linhas.push(["'" + id, data, hora, feira, dia, txt(v.mesa), txt(v.cliente), txt(v.pag),
          txt(it.cat || (it.preco < 0 ? 'Brinde' : '')), txt(it.nome), txt(it.base || it.nome),
          txt((it.adic || []).join(' ')), txt(it.obs), Number(it.qtd) || 0, Number(it.preco) || 0, null, Number(v.total) || 0]);
      });
      if (v.cli) cliente(ss, v.cli, tz);
    });
    if (linhas.length) {
      const r0 = sh.getLastRow() + 1;
      sh.getRange(r0, 1, linhas.length, 17).setValues(linhas);
      sh.getRange(r0, 16, linhas.length, 1).setFormulaR1C1('=RC[-2]*RC[-1]');
    }
    return resp({ ok: true, novas: novas, apagadas: apagadas });
  } catch (err) {
    return resp({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

function apagar(sh, lista) {
  if (!lista.length) return 0;
  const alvo = new Set(lista.map(String));
  const ult = sh.getLastRow();
  if (ult < 2) return 0;
  const col = sh.getRange(2, 1, ult - 1, 1).getDisplayValues();
  let n = 0;
  for (let i = col.length - 1; i >= 0; i--) {
    if (alvo.has(col[i][0])) { sh.deleteRow(i + 2); n++; }
  }
  return n;
}

function cliente(ss, c, tz) {
  const sh = ss.getSheetByName('Clientes');
  const ult = sh.getLastRow();
  const nomes = ult > 1 ? sh.getRange(2, 1, ult - 1, 1).getDisplayValues().map(r => r[0].toLowerCase()) : [];
  let row = nomes.indexOf(String(c.nome).toLowerCase()) + 2;
  if (row < 2) row = ult + 1;
  const ultima = c.ultima ? Utilities.formatDate(new Date(c.ultima), tz, 'dd/MM/yyyy HH:mm') : '';
  sh.getRange(row, 1, 1, 6).setValues([[txt(c.nome), c.carimbos || 0, c.visitas || 0, c.gasto || 0, ultima, c.resgates || 0]]);
}

function lerEstoque(ss) {
  const sh = ss.getSheetByName('Estoque');
  const ult = sh.getLastRow();
  if (ult < 2) return [];
  return sh.getRange(2, 1, ult - 1, 15).getValues()
    .filter(r => r[0])
    .map(r => ({ insumo: r[0], un: r[1], estoque: r[9], minimo: r[11], situacao: r[13], comprar: r[14], preco: r[3], variacao: r[5] }));
}

function txt(s) {
  s = s == null ? '' : String(s);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function resp(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
