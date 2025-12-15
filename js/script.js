function addImageToGallery(imageData) {
    const galleryItem = document.createElement('div');
    galleryItem.className = 'gallery-item';
    
    const image = document.createElement('img');
    image.src = imageData.url;
    image.alt = 'Imagem da atividade escolar';

    const captionInput = document.createElement('textarea');
    captionInput.className = 'caption-input';
    captionInput.placeholder = 'Escreva aqui a descrição da atividade...';
    captionInput.rows = 2;

    // Guardar descrição em tempo real
    captionInput.addEventListener('input', () => {
        galleryItem.dataset.caption = captionInput.value;
    });

    const removeButton = document.createElement('button');
    removeButton.className = 'remove-image';
    removeButton.innerHTML = '<span>Remover</span>';
    removeButton.onclick = function() {
        galleryItem.style.transform = 'scale(0.9)';
        galleryItem.style.opacity = '0';
        setTimeout(() => {
            galleryItem.remove();
            updatePreviewButtonState();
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

    galleryItem.style.opacity = '0';
    galleryItem.style.transform = 'translateY(20px)';
    gallery.appendChild(galleryItem);
    galleryItem.offsetHeight;
    galleryItem.style.transition = 'all 0.5s ease';
    galleryItem.style.opacity = '1';
    galleryItem.style.transform = 'translateY(0)';

    updatePreviewButtonState();
}
function collectPreviewItems() {
    previewItems = Array.from(gallery.querySelectorAll('.gallery-item')).map(item => {
        const img = item.querySelector('img');
        return { 
            src: img.src,
            caption: item.dataset.caption || 'Sem descrição'
        };
    });
}
