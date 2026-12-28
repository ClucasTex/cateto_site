// Envio dos formulários do site para o Gmail da CATETO.
// Se CATETO.GOOGLE (config.js) tiver o endereço da aplicação da conta Google, entrega diretamente a ela
// (_ferramentas/resposta-automatica.gs); se falhar ou não estiver preenchido, usa o FormSubmit (formsubmit.co).
window.catetoEnviar = function (assunto, campos) {
  if (!(window.CATETO && CATETO.GOOGLE)) return catetoFormSubmit(assunto, campos);
  return catetoGoogle(assunto, campos).catch(function () { return catetoFormSubmit(assunto, campos); });
};

window.catetoGoogle = function (assunto, campos) {
  var dados = {}, corpo, parar = new AbortController(), t = setTimeout(function () { parar.abort(); }, 40000);
  for (var k in campos) if (campos[k]) dados[k] = campos[k];
  corpo = JSON.stringify({ assunto: assunto, campos: dados });
  // sem cabeçalho JSON: o Apps Script não responde ao pedido prévio (preflight) que ele provoca
  return fetch(CATETO.GOOGLE, {
    method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" },
    keepalive: corpo.length < 20000, signal: parar.signal, body: corpo
  }).then(function (r) { return r.json(); }).then(function (j) {
    clearTimeout(t);
    if (String(j.success) !== "true") throw new Error("não entregue");
    return j;
  });
};

// O primeiro envio para um endereço novo faz o FormSubmit mandar um email de ativação para esse endereço.
window.catetoFormSubmit = function (assunto, campos) {
  var dados = { _subject: assunto, _template: "table", _captcha: "false" };
  for (var k in campos) if (campos[k]) dados[k] = campos[k];
  if (campos.Email) dados._replyto = campos.Email;
  var corpo = JSON.stringify(dados);
  return fetch("https://formsubmit.co/ajax/" + (window.CATETO && CATETO.EMAIL || "ct@cateto.pt"), {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    // continua a enviar mesmo que o visitante mude de página (o navegador limita estes envios a 64 KB)
    keepalive: corpo.length < 20000,
    body: corpo
  }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || String(j.success) === "false") throw new Error(j.message || "erro");
      return j;
    });
  });
};
