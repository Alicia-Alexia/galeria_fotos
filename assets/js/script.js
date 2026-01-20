const spinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');
const errorText = document.getElementById('error-text');
const galleryGrid = document.getElementById('gallery-grid');

async function fetchImages() {
    try {
        const response = await fetch('https://picsum.photos/v2/list?page=4&limit=9');

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }
        const data = await response.json();
        renderGallery(data);

    } catch (error) {
        console.error('Falha na requisição:', error);
        showError('Não foi possível carregar as imagens. Tente novamente mais tarde.');
    } finally {
        spinner.classList.add('hidden');
    }
}

function renderGallery(images) {
    const fragment = document.createDocumentFragment();

    images.forEach(image => {
        const card = document.createElement('div');
        card.className = 'group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 fade-in bg-white aspect-[4/3]';

        card.innerHTML = `
            <img 
                src="${image.download_url}" 
                alt="Foto por ${image.author}" 
                class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p class="text-white text-sm font-medium truncate w-full border-l-2 border-indigo-500 pl-2">
                    ${image.author}
                </p>
            </div>
        `;

        fragment.appendChild(card);
    });

    galleryGrid.innerHTML = '';
    galleryGrid.appendChild(fragment);

    galleryGrid.classList.remove('hidden');
}

function showError(msg) {
    errorText.textContent = msg;
    errorMessage.classList.remove('hidden');
}

document.addEventListener('DOMContentLoaded', fetchImages);