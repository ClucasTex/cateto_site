// Comentários de clientes (texto original do site cateto.pt). Para acrescentar um, junte uma linha à lista BASE.
(function () {
  var BASE = [
    ["Jorge Fonseca", "2026-09-10", "en", "Quick,efficient, very friendly good communicator,flexible English and Portuguese"],
    ["Sibylle Winter", "2025-09-24", "pt", "Gostámos muito do profissionalismo do Sr. Teixeira. Trabalhou de forma rápida, fiável e correta. As perguntas foram sempre respondidas. O Sr. Teixeira foi muito simpático, respondeu rapidamente ao nosso pedido e recomendamos vivamente que trabalhemos com ele.", "We were very pleased with Mr Teixeira's professionalism. He worked quickly, reliably and accurately. Our questions were always answered. Mr Teixeira was very friendly, responded quickly to our request, and we highly recommend working with him."],
    ["Michelle Monahan-Little", "2023-09-27", "en", "Thank you very much for your service to us. Our architect told me he was very pleased with your work and I found you were extremely efficient. You were happy to answer our questions. We are very grateful. I will recommend you to anyone I meet who is seeking a topographical survey."],
    ["António Martins", "2023-09-13", "en", "Carlos Teixeira offered an effective and competent job with a swift turnaround time. No fuss, no delays and at a very competitive price too. Specialised professionals like him are hard to find, especially if you are from out of town and just arrived in the area. I can highly recommend his work."],
    ["Johanna Batista", "2022-07-11", "en", "Thank you very much Carlos for your services. They have been of great help. You are a great and efficient professional and I will highly recommend you."],
    ["Marina R. Ramos", "2022-04-12", "pt", "O Atelier Cateto fez um trabalho muito profissional, de levantamento de uma propriedade antiga. Gostámos muito e recomendamos!", "Atelier Cateto did a very professional job surveying an old property. We were very pleased and recommend them!"],
    ["Anne Morizet", "2019-12-01", "fr", "Je recommande pour le sérieux du travail, la réactivité et la gentillesse. Merci Sr Carlos!", "I recommend them for the seriousness of their work, their responsiveness and their kindness. Thank you, Mr Carlos!"],
    ["Lunelli", "2017-05-26", "fr", "Nous sommes extrêmement satisfaits des services de M.Teixeira. Agréable, très efficace, et surtout rapide et fiable dans ses retours, nous ne pouvons que le recommander. Un grand merci pour son professionnalisme et sa gentillesse !", "We are extremely satisfied with Mr Teixeira's services. Pleasant, very efficient and, above all, quick and reliable in getting back to us, we can only recommend him. Many thanks for his professionalism and kindness!"],
    ["Francis Hurst", "2016-07-16", "en", "We were very impressed with the work carried out by CATETO in price, quality and timeliness. Carlos also provided additional detail about the land and worked very professionally with our neighbours. We can highly recommend his services."],
    ["Barry Evans", "2015-12-20", "en", "Carlos was recommended to us and we were completely satisfied with the work he undertook for us. The levels and shape of the land were difficult to work with but he produced a very good document. Thank you."],
    ["David Perkins", "2015-12-18", "en", "Carlos helped my wife and myself in a boundary dispute with a neighbour. He was friendly and co-operative and he went about his work efficiently and in a very professional manner. We have no hesitation in recommending him."],
    ["Tommy Segerlind", "2015-12-16", "en", "We are very satisfied with the work CATETO did with our plots. The dokumentation was excellent. We really recommend him!"],
    ["Francis McDonnell", "2015-12-16", "en", "Whenever I have used Carlos, I have been completely satisfied with his work, attention to detail and promptness of reply, I will be speaking to him again during 2016. Sorry I could not make it this year."],
    ["Ib Axelgaard, Silkeborg, Denmark", "2015-12-15", "en", "Carlos Teixeira has been an tremendous help to me during my quest to find a landslot in the contryside borght many years ago. He has also ensured prober documentation to the municipality, thus pushed a project closer til reality. I can recommend Carlos's work to anyone 😊 Did I forget to mention, that all communications was in english - very convient if you don't speak Portuguese. I will certainly use him in the future."],
    ["Nigel Anteney-Hoare", "2015-12-15", "en", "We used the services of Cateto to resolve the land areas for two pieces of land held in corporate names both for registration purposes and also for our information. We were totally satisfied with the service we received, especially as one plot was a very large area, in difficult terrain. We have no hesitation in recommending CATETO."],
    ["Trond Stokke", "2015-12-15", "en", "I am very satisfied with your services. I am impressed over your dedication you showed to your work, being eager to to deliver a good result, especially when you take in consideration the rather rough topography at our property."],
    ["Manuel L. Esquível", "2015-12-14", "en", "In both times I was pleased with the work of Topographer Carlos Teixeira. He has provided me with good and reliable results in accordance with the predefined objectives. I thus recommend the work of Topographer Carlos Teixeira."]
  ];
  var LG = { en: "EN", pt: "PT", fr: "FR" };
  var EN = (document.documentElement.lang || "").slice(0, 2) === "en";
  var T = EN ? {
    todos: "See all reviews", nome: "Please enter your name.", curto: "Please write your review (at least 10 characters).",
    aEnviar: "Sending…", ok: "Thank you! Your review has been sent and will be published once we have read it.",
    falhou: "Sending failed.", porEmail: "Email it to us", assunto: "[EN] Comentário para o site da CATETO"
  } : {
    todos: "Ver todos os comentários", nome: "Escreva o seu nome.", curto: "Escreva o comentário (pelo menos 10 caracteres).",
    aEnviar: "A enviar…", ok: "Obrigado! O comentário foi enviado e será publicado depois de lido.",
    falhou: "Não foi possível enviar.", porEmail: "Envie-o por email", assunto: "Comentário para o site da CATETO"
  };
  // na versão inglesa, os comentários em inglês aparecem primeiro (ver render)
  var SHOW = 3;
  var list = document.getElementById("rv-list"), more = document.getElementById("rv-more");
  if (!list) return;

  function data(d) { var p = d.split("-"); return p[2] + "/" + p[1] + "/" + p[0]; }
  var DE = { pt: "Translated from Portuguese", fr: "Translated from French" };
  function el(nome, dia, lg, texto, i, trad) {
    if (EN && trad) { texto = trad; }
    var a = document.createElement("article"); a.className = "rv";
    var mostrarTrad = EN && trad;
    a.lang = mostrarTrad ? "en" : (lg || "");
    var p = document.createElement("p"); p.textContent = texto;
    var f = document.createElement("footer");
    var b = document.createElement("b"); b.textContent = nome;
    var s = document.createElement("span"); s.textContent = data(dia);
    f.appendChild(b); f.appendChild(s);
    if (mostrarTrad) { var d = document.createElement("span"); d.className = "tr"; d.textContent = DE[lg] || ""; f.appendChild(d); }
    else if (LG[lg]) { var t = document.createElement("span"); t.className = "lg"; t.textContent = LG[lg]; f.appendChild(t); }
    a.appendChild(p); a.appendChild(f);
    if (i >= SHOW) a.hidden = true;
    return a;
  }
  function render(rows) {
    rows.sort(function (a, b) {
      if (EN && (a[2] === "en") !== (b[2] === "en")) return a[2] === "en" ? -1 : 1;
      return a[1] < b[1] ? 1 : -1;
    });
    list.innerHTML = "";
    rows.forEach(function (r, i) { list.appendChild(el(r[0], r[1], r[2], r[3], i, r[4])); });
    more.textContent = T.todos;
    more.hidden = rows.length <= SHOW;
  }
  render(BASE.slice());
  more.addEventListener("click", function () {
    list.querySelectorAll(".rv[hidden]").forEach(function (x) { x.hidden = false; });
    more.hidden = true;
  });

  // formulário de comentário, escondido atrás do botão "Deixar um comentário"
  var form = document.getElementById("cform"), out = document.getElementById("c-out");
  var abrir = document.getElementById("c-abrir");
  abrir.addEventListener("click", function () {
    form.hidden = false; abrir.hidden = true; abrir.setAttribute("aria-expanded", "true");
    form.nome.focus();
  });
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim(), texto = form.texto.value.trim(), email = form.email.value.trim();
    out.className = "form-msg err";
    if (!nome) { out.textContent = T.nome; form.nome.focus(); return; }
    if (texto.length < 10) { out.textContent = T.curto; form.texto.focus(); return; }
    var btn = form.querySelector("button");
    btn.disabled = true; out.className = "form-msg"; out.textContent = T.aEnviar;
    catetoEnviar(T.assunto, { Nome: nome, Email: email, "Comentário": texto }).then(function () {
      form.reset();
      out.textContent = T.ok;
    }).catch(function () {
      var corpo = "Nome: " + nome + (email ? "\nEmail: " + email : "") + "\n\n" + texto;
      out.className = "form-msg err";
      out.innerHTML = T.falhou + ' <a href="mailto:ct@cateto.pt?subject=' + encodeURIComponent(T.assunto) + '&amp;body=' + encodeURIComponent(corpo) + '">' + T.porEmail + '</a>.';
    }).then(function () { btn.disabled = false; });
  });

})();
