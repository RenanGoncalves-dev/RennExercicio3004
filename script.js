document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('activate-btn');
    
    btn.addEventListener('click', () => {
        // 1. Criar o elemento de efeito visual
        const overlay = document.createElement('div');
        overlay.classList.add('sith-mode');
        document.body.appendChild(overlay);

        // 2. Feedback no console (estilo Dev)
        console.log("Sith Mode Activated: Ativando sabre de luz duplo...");

        // 3. Mudar o texto do botão temporariamente
        const originalText = btn.innerText;
        btn.innerText = "SABRE ATIVADO!";
        btn.style.backgroundColor = "#fff";
        btn.style.color = "#ff0000";

        // 4. Remover o efeito após 2 segundos
        setTimeout(() => {
            overlay.remove();
            btn.innerText = originalText;
            btn.style.backgroundColor = "#ff0000";
            btn.style.color = "#fff";
        }, 2000);
    });
});