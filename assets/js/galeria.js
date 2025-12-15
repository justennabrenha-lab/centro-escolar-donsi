// ===========================
// GALERIA.JS - Funcionalidades da Galeria de Atividades
// ===========================

let uploadButton, imageUpload, gallery, errorMessage;

// Constante para a chave do localStorage
const GALLERY_STORAGE_KEY = 'donsi_gallery';

document.addEventListener('DOMContentLoaded', () => {
    uploadButton = document.querySelector('.upload-button');
    imageUpload = document.getElementById('imageUpload');
    gallery = document.getElementById('imageGallery');
    errorMessage = document.getElementById('errorMessage');
    
    if (!uploadButton || !imageUpload || !gallery || !errorMessage) {
        console.warn('Elementos da galeria não encontrados');
        return;
    }
    
    imageUpload.addEventListener('change', handleImageUpload);
    
    // Carregar galeria do localStorage ao iniciar
    loadGalleryFromStorage();
});

function showError(message) {
    errorMessage.textContent = message;
    errorMessage.style.display = 'block';
    setTimeout(() => {
        errorMessage.style.display = 'none';
    }, 5000);
}

function processImage(file) {
    return new Promise((resolve, reject) => {
        // Verificar formato
        if (!file.type.match(/^image\/(jpeg|webp)$/)) {
            reject('Por favor, use apenas imagens no formato JPG ou WEBP');
            return;
        }

        // Verificar tamanho
        if (file.size > 5 * 1024 * 1024) {
            reject('Arquivo muito grande. Por favor escolha um arquivo menor que 5 MB.');
            return;
        }

        const reader = new FileReader();
        reader.onload = function(e) {
            const img = new Image();
            img.onload = function() {
                // Se a imagem já está dentro das dimensões e tamanho desejado, usa o arquivo original
                if (file.size <= 200 * 1024 && img.width <= 800 && img.height <= 600) {
                    resolve({
                        base64: e.target.result,
                        name: file.name.split('.')[0]
                    });
                    return;
                }

                // Redimensionar/comprimir apenas quando necessário
                const canvas = document.createElement('canvas');
                let width = img.width;
                let height = img.height;

                if (width > 800 || height > 600) {
                    const ratio = Math.min(800 / width, 600 / height);
                    width = Math.round(width * ratio);
                    height = Math.round(height * ratio);
                }

                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                const outType = file.type === 'image/webp' ? 'image/webp' : 'image/jpeg';
                const quality = 0.90;

                canvas.toBlob((blob) => {
                    if (!blob) {
                        reject('Falha ao gerar a imagem comprimida');
                        return;
                    }
                    const reader2 = new FileReader();
                    reader2.onload = (e2) => {
                        resolve({
                            base64: e2.target.result,
                            name: file.name.split('.')[0]
                        });
                    };
                    reader2.readAsDataURL(blob);
                }, outType, quality);
            };
            img.onerror = () => reject('Erro ao processar a imagem');
            img.src = e.target.result;
        };
        reader.onerror = () => reject('Erro ao ler o arquivo');
        reader.readAsDataURL(file);
    });
}

function addImageToGallery(imageData) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    const itemId = 'gallery-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
    galleryItem.dataset.id = itemId;

    const image = document.createElement('img');
    image.src = imageData.base64;
    image.alt = 'Imagem da atividade escolar';

    const captionInput = document.createElement('textarea');
    captionInput.className = 'caption-input';
    captionInput.placeholder = 'Escreva aqui a descrição da atividade...';
    captionInput.rows = 2;
    if (imageData.caption) {
        captionInput.value = imageData.caption;
    }

    // Guardar descrição em tempo real e no localStorage
    captionInput.addEventListener('input', () => {
        galleryItem.dataset.caption = captionInput.value;
        saveGalleryToStorage();
    });

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-image';
    removeButton.innerHTML = '<span>Remover</span>';
    removeButton.onclick = function() {
        galleryItem.style.transform = 'scale(0.9)';
        galleryItem.style.opacity = '0';
        setTimeout(() => {
            galleryItem.remove();
            saveGalleryToStorage();
            if (typeof updatePreviewButtonState === 'function') updatePreviewButtonState();
        }, 300);
    };

    const caption = document.createElement('div');
    caption.className = 'gallery-caption';

    const captionText = document.createElement('span');
    captionText.textContent = imageData.name;

    caption.appendChild(captionText);
    caption.appendChild(removeButton);

    galleryItem.appendChild(image);
    galleryItem.appendChild(captionInput);
    galleryItem.appendChild(caption);

    if (!gallery) return;
    galleryItem.style.opacity = '0';
    galleryItem.style.transform = 'translateY(20px)';
    gallery.appendChild(galleryItem);

    galleryItem.offsetHeight;

    galleryItem.style.transition = 'all 0.5s ease';
    galleryItem.style.opacity = '1';
    galleryItem.style.transform = 'translateY(0)';

    if (typeof updatePreviewButtonState === 'function') updatePreviewButtonState();
}

async function handleImageUpload(e) {
    const files = Array.from(e.target.files);
    if (files.length === 0 || !uploadButton || !gallery) return;

    uploadButton.classList.add('uploading');

    try {
        for (const file of files) {
            try {
                const imageData = await processImage(file);
                addImageToGallery(imageData);
            } catch (error) {
                showError(error);
            }
        }
        // Salvar após upload
        saveGalleryToStorage();
    } finally {
        uploadButton.classList.remove('uploading');
        imageUpload.value = '';
        if (typeof updatePreviewButtonState === 'function') updatePreviewButtonState();
    }
}

// ===========================
// LOCALSTORAGE - Persistência
// ===========================

function saveGalleryToStorage() {
    if (!gallery) return;
    
    const items = Array.from(gallery.querySelectorAll('.gallery-item')).map(item => {
        const img = item.querySelector('img');
        const captionInput = item.querySelector('.caption-input');
        const captionText = item.querySelector('.gallery-caption span');
        
        return {
            id: item.dataset.id,
            base64: img ? img.src : '',
            caption: captionInput ? captionInput.value : '',
            name: captionText ? captionText.textContent : 'Sem título'
        };
    });
    
    try {
        localStorage.setItem(GALLERY_STORAGE_KEY, JSON.stringify(items));
        console.log('Galeria guardada em localStorage:', items.length, 'imagens');
    } catch (e) {
        if (e.name === 'QuotaExceededError') {
            showError('Espaço insuficiente. Remova algumas imagens e tente novamente.');
        } else {
            console.error('Erro ao guardar galeria:', e);
        }
    }
}

function loadGalleryFromStorage() {
    if (!gallery) return;
    
    try {
        const stored = localStorage.getItem(GALLERY_STORAGE_KEY);
        if (!stored) {
            console.log('Nenhuma galeria guardada');
            return;
        }
        
        const items = JSON.parse(stored);
        console.log('Carregando', items.length, 'imagens do localStorage');
        
        items.forEach(item => {
            addImageToGallery({
                base64: item.base64,
                caption: item.caption,
                name: item.name
            });
        });
    } catch (e) {
        console.error('Erro ao carregar galeria:', e);
        showError('Erro ao carregar galeria. Tente recarregar a página.');
    }
}
