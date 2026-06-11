// script.js

// Função para rolar suavemente para uma seção
function scrollToSection(id) {
    const section = document.getElementById(id);
    section.scrollIntoView({ behavior: 'smooth' });
}

// Formulário de contato
const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Simulação de envio
    formMessage.textContent = "Mensagem enviada com sucesso!";
    form.reset();

    setTimeout(() => {
        formMessage.textContent = "";
    }, 5000);
});
