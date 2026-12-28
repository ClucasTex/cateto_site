// Configuração do site CATETO
window.CATETO = {
  // Código do FormSubmit que entrega os pedidos de orçamento e os comentários no Gmail da CATETO.
  // Ao mudar para www.cateto.pt é preciso voltar a ativar o FormSubmit para esse domínio.
  // Fica como reserva quando GOOGLE está preenchido.
  EMAIL: "c073192bb2c9b9ce40ea7cf6d7747379",

  // Endereço da aplicação Web da conta Google da CATETO (termina em /exec), que recebe os pedidos diretamente.
  // Deixe "" para usar só o FormSubmit.
  GOOGLE: "",

  // Tour virtual (pasta do Panotour com o ficheiro fundo.html) que roda no fundo da secção CATETO360.
  // Deixe "" para usar só a panorâmica abaixo.
  TOUR: "tour/principal/",

  // Panorâmica 360° usada se o tour não existir (imagem equirectangular 2:1, ex.: 6000x3000).
  PANORAMA: "assets/360.jpg"
};
