// Envio dos formulários do site diretamente para o email da CATETO, através do FormSubmit (formsubmit.co).
// O primeiro envio para um endereço novo faz o FormSubmit mandar um email de ativação para esse endereço.
window.catetoEnviar = function (assunto, campos) {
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
