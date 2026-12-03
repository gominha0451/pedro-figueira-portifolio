// Aprimoramento progressivo para o formulário de contato
// O portfólio funciona integralmente sem JavaScript; este script apenas exibe
// uma confirmação visual amigável ao enviar a mensagem em contato.html.
document.addEventListener("DOMContentLoaded", function () {
  var formulario = document.getElementById("form-contato");
  var feedback = document.getElementById("feedback-envio");

  if (!formulario || !feedback) {
    return;
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    var nomeInput = document.getElementById("nome");
    var nome = nomeInput ? nomeInput.value.trim() : "";
    var saudacao = nome ? nome + ", sua" : "Sua";

    feedback.textContent =
      saudacao +
      " mensagem foi preparada! Em um site estático no GitHub Pages, envie diretamente pelo link de e-mail abaixo caso queira resposta imediata.";
    feedback.classList.add("visivel");
    formulario.reset();
  });
});

document.addEventListener("DOMContentLoaded", function () {
  var imagens = document.querySelectorAll("figure img");
  if (!imagens.length) return;

  var visualizador = document.createElement("dialog");
  visualizador.className = "visualizador-imagem";
  visualizador.setAttribute("aria-label", "Visualizador de imagem em tela cheia");

  var fechar = document.createElement("button");
  fechar.type = "button";
  fechar.className = "fechar-visualizador";
  fechar.setAttribute("aria-label", "Fechar imagem ampliada");
  fechar.textContent = "X";
  fechar.autofocus = true;

  var foto = document.createElement("img");
  foto.className = "visualizador-foto";
  var legenda = document.createElement("p");
  legenda.className = "legenda-visualizador";

  visualizador.append(fechar, foto, legenda);
  document.body.appendChild(visualizador);

  function ampliar(imagem) {
    foto.src = imagem.currentSrc || imagem.src;
    foto.alt = imagem.alt;
    legenda.textContent = imagem.alt;
    visualizador.showModal();
  }

  function adicionarBotao(imagem) {
    if (imagem.dataset.ampliavel || !imagem.naturalWidth) return;
    imagem.dataset.ampliavel = "true";

    var botao = document.createElement("button");
    botao.type = "button";
    botao.className = "botao-ampliar-imagem";
    botao.textContent = "\u2197\u2199";
    botao.setAttribute("aria-label", "Ampliar imagem: " + (imagem.alt || "fotografia"));
    botao.addEventListener("click", function () {
      ampliar(imagem);
    });
    imagem.parentElement.appendChild(botao);
  }

  imagens.forEach(function (imagem) {
    if (imagem.complete) {
      adicionarBotao(imagem);
    } else {
      imagem.addEventListener("load", function () {
        adicionarBotao(imagem);
      }, { once: true });
    }
  });

  fechar.addEventListener("click", function () {
    visualizador.close();
  });

  visualizador.addEventListener("click", function (evento) {
    if (evento.target === visualizador) visualizador.close();
  });

  visualizador.addEventListener("close", function () {
    foto.removeAttribute("src");
  });
});
