// Simulação local: impede que o formulário envie informações a um servidor.
const form = document.getElementById('contact-form');
const status = document.getElementById('status');
form.addEventListener('submit', (event) => {
    event.preventDefault();
    form.reset();
    status.textContent = 'Envio simulado com sucesso! Nenhum dado foi transmitido.';
});
form.addEventListener('reset', () => { status.textContent = ''; });
document.getElementById('send').disabled = false;
