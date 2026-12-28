// CATETO: resposta automática aos pedidos de orçamento do site, enviada a partir deste Gmail.
// Instalar: escolher a função "instalar" e carregar em Executar (uma só vez).
// Parar: escolher a função "desligar" e carregar em Executar.

var NOME = 'CATETO Topografia';
var MINUTOS = 5;          // de quantos em quantos minutos verifica (1, 5, 10, 15 ou 30)
var MAXIMO_POR_DIA = 40;  // travão, para o caso de alguém abusar do formulário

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
    var hoje = Utilities.formatDate(new Date(), 'Europe/Lisbon', 'yyyy-MM-dd');
    var dia = JSON.parse(p.getProperty('dia') || '{}');
    if (dia.data !== hoje) dia = { data: hoje, enviados: [] };

    var conversas = GmailApp.search('from:submissions@formsubmit.co subject:orçamento newer_than:2d in:anywhere', 0, 50);
    conversas.forEach(function (c) {
      c.getMessages().forEach(function (m) {
        var id = m.getId();
        if (vistos.indexOf(id) >= 0 || m.getDate().getTime() < inicio) return;
        if (m.getFrom().indexOf('submissions@formsubmit.co') < 0) return;
        var assunto = m.getSubject();
        if (!/^(\[(EN|FR)\] )?Pedido de orçamento/.test(assunto)) return;

        var email = emailDoCliente(m.getBody());
        var responder = email && dia.enviados.indexOf(email) < 0 && dia.enviados.length < MAXIMO_POR_DIA;
        // regista antes de enviar, para nunca responder duas vezes ao mesmo pedido
        vistos.push(id);
        if (responder) dia.enviados.push(email);
        p.setProperty('vistos', JSON.stringify(vistos.slice(-200)));
        p.setProperty('dia', JSON.stringify(dia));
        if (!responder) return;

        var lingua = (assunto.match(/^\[(EN|FR)\]/) || [])[1] || 'PT';
        try { enviar(email, lingua); }
        catch (e) { console.error('Não foi possível responder ao pedido ' + id + ': ' + e); }
      });
    });
  } finally {
    trinco.releaseLock();
  }
}

// Lê o campo "Email" da tabela que o FormSubmit envia.
function emailDoCliente(html) {
  var m = html.match(/<strong>\s*email\s*<\/strong>\s*<\/td>\s*<td[^>]*>\s*(?:<pre[^>]*>)?([^<]*)/i);
  if (!m) return '';
  var email = m[1].replace(/&#0?39;/g, "'").replace(/&amp;/g, '&').trim().toLowerCase();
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
