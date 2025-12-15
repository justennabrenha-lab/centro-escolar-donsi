// ===========================
// PREVIEW.JS - Funcionalidades de Pré-visualização
// ===========================

let previewBtn, previewModal, modalImage, modalCaption, prevBtn, nextBtn, closeModal, gallery;
let previewItems = [];
let currentIndex = 0;

document.addEventListener('DOMContentLoaded', () => {
    previewBtn = document.getElementById('previewBtn');
    previewModal = document.getElementById('previewModal');
    modalImage = document.getElementById('modalImage');
    modalCaption = document.getElementById('modalCaption');
    prevBtn = document.getElementById('prevBtn');
    nextBtn = document.getElementById('nextBtn');
    closeModal = document.getElementById('closeModal');
    gallery = document.getElementById('imageGallery');
    
    if (!previewBtn || !previewModal || !modalImage || !prevBtn || !nextBtn || !closeModal || !gallery) {
        console.warn('Elementos do modal não encontrados');
        return;
    }
    
    prevBtn.addEventListener('click', () => openModal(currentIndex - 1));
    nextBtn.addEventListener('click', () => openModal(currentIndex + 1));
    closeModal.addEventListener('click', closePreview);
    previewModal.addEventListener('click', (e) => {
        if (e.target === previewModal) closePreview();
    });
    document.addEventListener('keydown', handleKeydown);
    previewBtn.addEventListener('click', () => {
        collectPreviewItems();
        if (previewItems.length === 0) {
            if (typeof showError === 'function') showError('Não há imagens para pré-visualizar');
            return;
        }
        openModal(previewItems.length - 1);
    });
});

function collectPreviewItems() {
    if (!gallery) return;
    previewItems = Array.from(gallery.querySelectorAll('.gallery-item')).map(item => {
        const img = item.querySelector('img');
        const captionInput = item.querySelector('.caption-input');
        return {
            src: img ? img.src : '',
            caption: captionInput ? captionInput.value : 'Sem descrição',
            id: item.dataset.id
        };
    });
    console.log('Itens de preview coletados:', previewItems.length);
}

function openModal(index) {
    if (!previewItems || previewItems.length === 0 || !modalImage || !modalCaption || !previewModal) return;
    currentIndex = (index + previewItems.length) % previewItems.length;
    modalImage.src = previewItems[currentIndex].src;
    modalCaption.textContent = previewItems[currentIndex].caption || '';
    previewModal.classList.add('open');
    previewModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
}

function closePreview() {
    if (!previewModal || !modalImage) return;
    previewModal.classList.remove('open');
    previewModal.setAttribute('aria-hidden', 'true');
    modalImage.src = '';
    document.body.classList.remove('modal-open');
}

function handleKeydown(e) {
    if (!previewModal || !previewModal.classList.contains('open')) return;
    if (e.key === 'Escape') closePreview();
    if (e.key === 'ArrowLeft') openModal(currentIndex - 1);
    if (e.key === 'ArrowRight') openModal(currentIndex + 1);
}

// Listeners são configurados dentro de DOMContentLoaded acima
