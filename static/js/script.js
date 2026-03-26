document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('apod-form');
    const dateInput = document.getElementById('birthdate');
    const resultSection = document.getElementById('result-section');
    const loading = document.getElementById('loading');
    const apodContent = document.getElementById('apod-content');
    const errorMessage = document.getElementById('error-message');
    const searchBtn = document.getElementById('search-btn');

    // UI Elements
    const apodTitle = document.getElementById('apod-title');
    const apodImage = document.getElementById('apod-image');
    const apodVideo = document.getElementById('apod-video');
    const apodDateDisplay = document.getElementById('apod-date-display');
    const apodCopyright = document.getElementById('apod-copyright');
    const apodExplanation = document.getElementById('apod-explanation');

    // Set max date to today
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('max', today);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const date = dateInput.value;
        if (!date) return;

        // Reset and show loading
        resultSection.classList.remove('hidden');
        loading.classList.remove('hidden');
        apodContent.classList.add('hidden');
        errorMessage.classList.add('hidden');
        searchBtn.disabled = true;
        
        // Hide media
        apodImage.classList.add('hidden');
        apodImage.src = '';
        apodVideo.classList.add('hidden');
        apodVideo.src = '';

        try {
            // Fetching diretamente da API da NASA temporariamente para que você possa ver funcionando sem o Python
            const API_KEY = 'NkcMkGVQ93YFzbHu22bfwRadeWbC9hr2EVBnAiw7';
            const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${API_KEY}&date=${date}`);
            
            if (!response.ok) {
                throw new Error('Falha ao buscar os dados da NASA.');
            }
            
            const data = await response.json();
            
            if (data.error) {
                throw new Error(data.error.message || 'Erro da API da NASA');
            }
            
            // Populate content
            apodTitle.textContent = data.title || 'Título Indisponível';
            apodExplanation.textContent = data.explanation || 'Descrição não disponível para esta data.';
            
            // Format date for display (BR format)
            const dateObj = new Date(data.date + 'T00:00:00');
            apodDateDisplay.textContent = dateObj.toLocaleDateString('pt-BR');
            
            apodCopyright.textContent = data.copyright || 'NASA / Domínio Público';

            // Handle Image or Video
            if (data.media_type === 'video') {
                apodVideo.src = data.url;
                apodVideo.classList.remove('hidden');
            } else {
                apodImage.src = data.hdurl || data.url;
                apodImage.classList.remove('hidden');
            }

            // Show content
            loading.classList.add('hidden');
            apodContent.classList.remove('hidden');
            
            // Scroll to results
            resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            
        } catch (error) {
            console.error('Erro:', error);
            loading.classList.add('hidden');
            errorMessage.classList.remove('hidden');
        } finally {
            searchBtn.disabled = false;
        }
    });
});
