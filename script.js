// Mostrar texto extra ao clicar no botão
document.getElementById("learnMoreBtn").addEventListener("click", function() {
    const moreText = document.getElementById("moreText");
    if (moreText.style.display === "none") {
        moreText.style.display = "block";
    } else {
        moreText.style.display = "none";
    }
});

// Simulação de envio de formulário
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    document.getElementById("formResponse").textContent = `Obrigado, ${name}! Sua mensagem foi enviada.`;
    document.getElementById("contactForm").reset();
});