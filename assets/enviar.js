// Envio dos formulários do site diretamente para o email da CATETO, através do FormSubmit (formsubmit.co).
// O primeiro envio para um endereço novo faz o FormSubmit mandar um email de ativação para esse endereço.
window.catetoEnviar = function (assunto, campos) {
  var dados = { _subject: assunto, _template: "table", _captcha: "false" };
  for (var k in campos) if (campos[k]) dados[k] = campos[k];
  if (campos.Email) dados._replyto = campos.Email;
  return fetch("https://formsubmit.co/ajax/" + (window.CATETO && CATETO.EMAIL || "ct@cateto.pt"), {
    method: "POST",
    headers: { "Content-Type": "application/json", "Accept": "application/json" },
    body: JSON.stringify(dados)
  }).then(function (r) {
    return r.json().catch(function () { return {}; }).then(function (j) {
      if (!r.ok || String(j.success) === "false") throw new Error(j.message || "erro");
      return j;
    });
  });
};

// Envio com resposta automática para o cliente. O FormSubmit só a manda em envios normais (sem AJAX) e com
// reCAPTCHA, por isso o navegador passa pela página do FormSubmit e volta ao site com ?pedido=enviado.
window.catetoEnviarComResposta = function (assunto, campos, resposta) {
  var dados = {
    _subject: assunto, _template: "table", _autoresponse: resposta,
    _next: location.origin + location.pathname + "?pedido=enviado"
  };
  // o campo tem de se chamar "email" para o FormSubmit saber a quem responder
  for (var k in campos) if (campos[k]) dados[k === "Email" ? "email" : k] = campos[k];
  var f = document.createElement("form");
  f.method = "POST";
  f.action = "https://formsubmit.co/" + (window.CATETO && CATETO.EMAIL || "ct@cateto.pt");
  f.hidden = true;
  for (var n in dados) {
    var i = document.createElement("input");
    i.type = "hidden"; i.name = n; i.value = dados[n];
    f.appendChild(i);
  }
  document.body.appendChild(f);
  f.submit();
};
