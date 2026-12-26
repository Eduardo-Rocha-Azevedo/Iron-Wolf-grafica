const WHATSAPP = "5541987074192";

document.getElementById("form-contato").addEventListener("submit", e => {
  e.preventDefault();
  const nome = document.getElementById("contato-nome").value;
  const duvida = document.getElementById("contato-duvida").value;
  const msg = `Olá! Sou ${nome}.\nMinha dúvida: ${duvida}`;
  window.location.href = "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(msg);
});