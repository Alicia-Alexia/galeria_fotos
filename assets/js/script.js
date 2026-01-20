const spinner = document.getElementById('loading-spinner');
const errorMessage = document.getElementById('error-message');
const galleryGrid = document.getElementById('gallery-grid');
const loadMoreContainer = document.getElementById('load-more-container');
const loadMoreBtn = document.getElementById('load-more-btn');

let currentPage = 3;
let isFetching = false;

async function fetchImages(page = 1) {
    if (isFetching) return;
    
    isFetching = true;

    if (page === 1) {
        spinner.classList.remove('hidden');
    } else {
        loadMoreBtn.textContent = 'Carregando...';
        loadMoreBtn.disabled = true;
    }
    
    errorMessage.classList.add('hidden');

    try {
        const response = await fetch(`https://picsum.photos/v2/list?page=${page}&limit=6`);

        if (!response.ok) throw new Error(`Erro: ${response.status}`);

        const data = await response.json();
        
        renderGallery(data);
        
        currentPage++;
        
        loadMoreContainer.classList.remove('hidden');

    } catch (error) {
        console.error(error);
        if (page === 1) {
            document.getElementById('error-text').textContent = "Falha ao conectar com a API.";
            errorMessage.classList.remove('hidden');
        } else {
            alert('Não foi possível carregar mais imagens.');
        }
    } finally {
        isFetching = false;
        spinner.classList.add('hidden');
        loadMoreBtn.textContent = 'Carregar mais fotos';
        loadMoreBtn.disabled = false;
        
        if (!loadMoreBtn.querySelector('svg')) {
             loadMoreBtn.innerHTML = `Carregar mais fotos <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 14l-7 7m0 0l-7-7m7 7V3" /></svg>`;
        }
    }
}

function renderGallery(images) {
    const fragment = document.createDocumentFragment();

    images.forEach(image => {
        const card = document.createElement('div');
        card.className = 'group relative overflow-hidden rounded-xl shadow-md hover:shadow-xl transition-all duration-300 fade-in bg-slate-200 aspect-[4/3]';

        card.innerHTML = `
            <img 
                src="${image.download_url}" 
                alt="Foto por ${image.author}" 
                class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                loading="lazy"
            >
            <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <div class="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <p class="text-xs uppercase tracking-wider opacity-80">Fotógrafo</p>
                    <p class="font-semibold text-lg">${image.author}</p>
                </div>
            </div>
        `;
        fragment.appendChild(card);
    });

    galleryGrid.classList.remove('hidden');
    galleryGrid.appendChild(fragment);
}

loadMoreBtn.addEventListener('click', () => fetchImages(currentPage));
document.addEventListener('DOMContentLoaded', () => fetchImages(currentPage));