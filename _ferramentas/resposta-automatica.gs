// CATETO: recebe os pedidos do site, entrega-os neste Gmail e manda a resposta automática ao cliente.
// Recebe de duas formas: diretamente do site (doPost, depois de implementado como aplicação Web)
// e, como reserva, através dos emails do FormSubmit (responderPedidos, de 5 em 5 minutos).
// Instalar: escolher a função "instalar" e carregar em Executar (uma só vez).
// Parar: escolher a função "desligar" e carregar em Executar.

var NOME = 'CATETO Topografia';
var MINUTOS = 5;          // de quantos em quantos minutos verifica (1, 5, 10, 15 ou 30)
var MAXIMO_POR_DIA = 40;  // respostas automáticas: travão, para o caso de alguém abusar do formulário
var MAXIMO_PEDIDOS = 50;  // pedidos recebidos diretamente por dia (o Gmail só deixa enviar 100 emails por dia)

var RESPOSTAS = {
  PT: {
    assunto: 'Recebemos o seu pedido de orçamento',
    texto: [
      'Olá,',
      'Recebemos o seu pedido de orçamento, obrigado pelo contacto. Vamos analisá-lo e respondemos em breve.',
      'Para prepararmos um valor mais rigoroso, envie-nos em resposta a este email o objetivo do levantamento (por exemplo, projeto, licenciamento, compra e venda, partilhas ou obra), o pin de localização do terreno ou imóvel (por exemplo, a ligação do Google Maps) e, se tiver, plantas, cadernetas prediais ou fotografias do local.',
      'O nosso horário é de segunda a sexta-feira, das 8h às 18h.',
      'Com os melhores cumprimentos'
    ]
  },
  EN: {
    assunto: 'We have received your quote request',
    texto: [
      'Hello,',
      'We have received your quote request, thank you for getting in touch. We will review it and reply shortly.',
      'To help us prepare a more accurate price, please reply to this email with the purpose of the survey (for example, a design project, planning permission, sale or purchase, division of property or construction), a location pin for the land or property (a Google Maps link, for example) and, if you have them, plans, land registry documents or photos of the site.',
      'Our office hours are Monday to Friday, 8 am to 6 pm (Portugal time).',
      'Best regards'
    ]
  },
  FR: {
    assunto: 'Nous avons bien reçu votre demande de devis',
    texto: [
      'Bonjour,',
      'Nous avons bien reçu votre demande de devis, merci pour votre message. Nous allons l’étudier et vous répondrons rapidement.',
      'Pour nous aider à établir un prix plus précis, envoyez-nous en réponse à ce message l’objectif du levé (par exemple, projet, permis de construire, achat ou vente, partage ou travaux), la position du terrain ou du bâtiment (par exemple, un lien Google Maps) et, si vous en disposez, des plans, des documents cadastraux ou des photos du site.',
      'Nos horaires : du lundi au vendredi, de 8 h à 18 h (heure du Portugal).',
      'Meilleures salutations'
    ]
  }
};
var CONTACTOS = ['Carlos Teixeira', 'CATETO Topografia, Tavira', 'Tel. +351 962 604 606 | +351 281 322 524', 'ct@cateto.pt | www.cateto.pt'];

function instalar() {
  apagarAcionadores();
  var p = PropertiesService.getScriptProperties();
  if (!p.getProperty('inicio')) p.setProperty('inicio', String(Date.now()));
  ScriptApp.newTrigger('responderPedidos').timeBased().everyMinutes(MINUTOS).create();
  // manda um exemplo para o próprio Gmail, para ver como fica
  enviar(Session.getEffectiveUser().getEmail(), 'PT');
}

function desligar() {
  apagarAcionadores();
  // ao voltar a instalar, não responde aos pedidos que chegaram enquanto esteve desligado
  PropertiesService.getScriptProperties().deleteProperty('inicio');
}

function apagarAcionadores() {
  ScriptApp.getProjectTriggers().forEach(function (t) { ScriptApp.deleteTrigger(t); });
}

function responderPedidos() {
  var trinco = LockService.getScriptLock();
  if (!trinco.tryLock(1000)) return;
  try {
    var p = PropertiesService.getScriptProperties();
    var inicio = Number(p.getProperty('inicio') || Date.now());
    var vistos = JSON.parse(p.getProperty('vistos') || '[]');

    var conversas = GmailApp.search('from:submissions@formsubmit.co subject:orçamento newer_than:2d in:anywhere', 0, 50);
    conversas.forEach(function (c) {
      c.getMessages().forEach(function (m) {
        var id = m.getId();
        if (vistos.indexOf(id) >= 0 || m.getDate().getTime() < inicio) return;
        if (m.getFrom().indexOf('submissions@formsubmit.co') < 0) return;
        var assunto = m.getSubject();
        if (!/^(\[(EN|FR)\] )?Pedido de orçamento/.test(assunto)) return;

        var email = emailDoCliente(m.getBody());
        // regista antes de responder, para nunca responder duas vezes ao mesmo pedido
        vistos.push(id);
        p.setProperty('vistos', JSON.stringify(vistos.slice(-200)));
        responderAoCliente(p, email, assunto);
      });
    });
  } finally {
    trinco.releaseLock();
  }
}

// Contas do dia: a quem já se respondeu e quantos pedidos entraram diretamente.
function contasDoDia(p) {
  var hoje = Utilities.formatDate(new Date(), 'Europe/Lisbon', 'yyyy-MM-dd');
  var dia = JSON.parse(p.getProperty('dia') || '{}');
  return dia.data === hoje ? dia : { data: hoje, enviados: [], pedidos: 0 };
}

// Uma resposta por cliente e por dia, na língua indicada no assunto.
function responderAoCliente(p, email, assunto) {
  var dia = contasDoDia(p);
  if (!email || dia.enviados.indexOf(email) >= 0 || dia.enviados.length >= MAXIMO_POR_DIA) return;
  dia.enviados.push(email);
  p.setProperty('dia', JSON.stringify(dia));
  var lingua = (assunto.match(/^\[(EN|FR)\]/) || [])[1] || 'PT';
  try { enviar(email, lingua); }
  catch (e) { console.error('Não foi possível mandar a resposta automática: ' + e); }
}

// Pedidos e comentários enviados diretamente pelo site.
function doPost(e) {
  var trinco = LockService.getScriptLock();
  try {
    trinco.waitLock(20000);
    var dados = JSON.parse(e.postData.contents);
    var assunto = String(dados.assunto || '').replace(/\s+/g, ' ').trim().slice(0, 200);
    if (!/^(\[(EN|FR)\] )?(Pedido de orçamento|Comentário para o site)/.test(assunto)) throw new Error('assunto');
    var campos = Object.keys(dados.campos || {}).slice(0, 10).map(function (k) {
      return [k.slice(0, 40), String(dados.campos[k]).trim().slice(0, 8000)];
    }).filter(function (c) { return c[1]; });
    if (!campos.length) throw new Error('sem dados');

    var p = PropertiesService.getScriptProperties();
    var dia = contasDoDia(p);
    if ((dia.pedidos || 0) >= MAXIMO_PEDIDOS) throw new Error('limite diário');
    dia.pedidos = (dia.pedidos || 0) + 1;
    p.setProperty('dia', JSON.stringify(dia));

    var email = emailValido((dados.campos || {}).Email);
    entregar(assunto, campos, email);
    if (/Pedido de orçamento/.test(assunto)) responderAoCliente(p, email, assunto);
    return json({ success: 'true' });
  } catch (erro) {
    console.error('Pedido do site não entregue: ' + erro);
    return json({ success: 'false' });
  } finally {
    trinco.releaseLock();
  }
}

// Abrir o endereço da aplicação no navegador mostra esta frase, para confirmar que está ligada.
function doGet() {
  return ContentService.createTextOutput('CATETO: a receber pedidos do site.');
}

function json(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}

// Põe o pedido na caixa de entrada deste Gmail, por ler. Responder ao email responde ao cliente.
function entregar(assunto, campos, email) {
  var html = '<table style="font-family:Arial,Helvetica,sans-serif;font-size:14px;border-collapse:collapse">' +
    campos.map(function (c) {
      return '<tr><td style="border:1px solid #ddd;padding:8px;vertical-align:top"><b>' + escapar(c[0]) +
        '</b></td><td style="border:1px solid #ddd;padding:8px;white-space:pre-wrap">' + escapar(c[1]) + '</td></tr>';
    }).join('') + '</table>';
  var opcoes = { name: 'Site CATETO', htmlBody: html };
  if (email) opcoes.replyTo = email;
  var texto = campos.map(function (c) { return c[0] + ': ' + c[1]; }).join('\n');
  var m = GmailApp.createDraft(Session.getEffectiveUser().getEmail(), assunto, texto, opcoes).send();
  try { m.markUnread(); } catch (e) { console.warn('Pedido entregue, mas não ficou por ler: ' + e); }
}

function escapar(t) {
  return t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Lê o campo "Email" da tabela que o FormSubmit envia.
function emailDoCliente(html) {
  var m = html.match(/<strong>\s*email\s*<\/strong>\s*<\/td>\s*<td[^>]*>\s*(?:<pre[^>]*>)?([^<]*)/i);
  if (!m) return '';
  return emailValido(m[1].replace(/&#0?39;/g, "'").replace(/&amp;/g, '&'));
}

function emailValido(texto) {
  var email = String(texto || '').trim().toLowerCase();
  if (!/^[a-z0-9._%+'&-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email) || email.length > 120) return '';
  return /@formsubmit\.co$/.test(email) ? '' : email;
}

function enviar(para, lingua) {
  var r = RESPOSTAS[lingua];
  var html = '<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#1E1F1C">' +
    r.texto.map(function (t) { return '<p style="margin:0 0 14px">' + t + '</p>'; }).join('') +
    '<p style="margin:0"><b>' + CONTACTOS[0] + '</b><br>' + CONTACTOS.slice(1).join('<br>') + '</p></div>';
  GmailApp.sendEmail(para, r.assunto, r.texto.join('\n\n') + '\n\n' + CONTACTOS.join('\n'), { name: NOME, htmlBody: html });
}
