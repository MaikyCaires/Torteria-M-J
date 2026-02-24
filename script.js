function abrirWhatsApp(numero) {
    const mensagem = "Olá! Vim pelo link da bio da Torteria M & J 🍰";
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}