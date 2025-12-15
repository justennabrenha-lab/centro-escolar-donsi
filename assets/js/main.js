// ===========================
// MAIN.JS - Scripts Gerais de Navegação e Funcionalidades Globais
// ===========================

// Utilitário partilhado para atualizar estado do botão de pré-visualização
function updatePreviewButtonState() {
    const gallery = document.getElementById('imageGallery');
    const previewBtn = document.getElementById('previewBtn');
    if (!gallery || !previewBtn) return;
    const count = gallery.querySelectorAll('.gallery-item').length;
    previewBtn.disabled = count === 0;
}

// Código para formulários e outras funcionalidades gerais
document.addEventListener('DOMContentLoaded', () => {
    // Inicialização de componentes globais
    updatePreviewButtonState();
});

// Função para validação de formulários
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (!form) return false;

    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(field => {
        if (!field.value.trim()) {
            field.style.borderColor = '#ff3d3d';
            isValid = false;
        } else {
            field.style.borderColor = '';
        }
    });

    return isValid;
}

// Função para mostrar mensagens
function showMessage(message, type = 'success') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem;
        background: ${type === 'success' ? '#e6ffed' : '#ffe6e6'};
        color: ${type === 'success' ? '#166534' : '#c00'};
        border-radius: 8px;
        z-index: 9999;
        animation: slideIn 0.3s ease;
    `;

    document.body.appendChild(messageDiv);

    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}
