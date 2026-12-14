// Botão de cor: alterna entre preto e branco (padrão), só branco e só preto.
// A escolha fica guardada no navegador da visitante.
(function () {
  var botao = document.getElementById("botao-tema");
  if (!botao) return;
  var texto = document.getElementById("botao-tema-texto");
  var ordem = ["misto", "branco", "preto"];
  var rotulos = { misto: "Só branco", branco: "Só preto", preto: "Preto e branco" };
  var atual = "misto";
  try {
    var salvo = window.localStorage.getItem("tema-site");
    if (ordem.indexOf(salvo) >= 0) atual = salvo;
  } catch (e) { /* sem armazenamento, fica no padrão */ }
  function aplicar() {
    document.documentElement.setAttribute("data-tema", atual);
    texto.textContent = rotulos[atual];
    botao.setAttribute("aria-label", "Mudar a cor do site para " + rotulos[atual].toLowerCase());
  }
  botao.addEventListener("click", function () {
    atual = ordem[(ordem.indexOf(atual) + 1) % ordem.length];
    try { window.localStorage.setItem("tema-site", atual); } catch (e) { /* ignora */ }
    aplicar();
  });
  aplicar();
})();

// Formulário de assinatura: cadastra no servidor e tenta abrir o pagamento.
// Se o pagamento online ainda não estiver ativado, mostra a mensagem
// honesta do servidor (o cadastro já ficou guardado).
(function () {
  var form = document.getElementById("assinar");
  if (!form) return;
  var msg = document.getElementById("form-msg");
  var select = form.querySelector('select[name="planId"]');

  document.querySelectorAll("[data-assinar]").forEach(function (botao) {
    botao.addEventListener("click", function () {
      select.value = botao.getAttribute("data-assinar");
      form.scrollIntoView({ behavior: "smooth", block: "start" });
      form.querySelector('input[name="name"]').focus({ preventScroll: true });
    });
  });

  function mostrar(texto, tipo) {
    msg.textContent = texto;
    msg.className = "form-msg " + tipo;
  }

  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    var dados = {
      name: form.name.value,
      email: form.email.value,
      phone: form.phone.value,
      planId: select.value,
      consent: form.consent.checked,
      website: form.website.value,
    };
    var botao = form.querySelector('button[type="submit"]');
    botao.disabled = true;
    mostrar("Enviando seu cadastro…", "");

    fetch("/api/assinaturas", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(dados),
    })
      .then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (!res.ok) throw new Error(res.j.erro || "Confira os dados e tente de novo.");
        mostrar(res.j.mensagem + " Abrindo o pagamento seguro…", "sucesso");
        return fetch("/api/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ subscriptionId: res.j.id }),
        }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); });
      })
      .then(function (res) {
        if (res.ok && res.j.url) {
          window.location.href = res.j.url;
        } else {
          mostrar(res.j.erro || "Cadastro guardado. Entraremos em contato pelo WhatsApp.", "sucesso");
        }
      })
      .catch(function (err) {
        mostrar(err.message || "Não foi possível enviar agora. Tente de novo ou fale pelo WhatsApp.", "erro");
      })
      .finally(function () { botao.disabled = false; });
  });

  // Retorno do pagamento (?assinatura=sucesso|cancelada)
  var params = new URLSearchParams(window.location.search);
  if (params.get("assinatura") === "sucesso") {
    mostrar("Assinatura concluída! Em breve entraremos em contato pelo WhatsApp para agendar sua primeira sessão.", "sucesso");
  } else if (params.get("assinatura") === "cancelada") {
    mostrar("Pagamento cancelado — seu cadastro continua guardado. Quando quiser concluir, é só assinar de novo ou falar pelo WhatsApp.", "erro");
  }
})();
