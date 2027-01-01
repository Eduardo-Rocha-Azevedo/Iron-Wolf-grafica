document.getElementById("form-contato")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("contato-nome").value;
  const duvida = document.getElementById("contato-duvida").value;
  const msg = `Olá! Sou ${nome}.\n\nMinha dúvida: ${duvida}`;
  window.location.href =
    "https://wa.me/5541987074192?text=" + encodeURIComponent(msg);
});