document.addEventListener('DOMContentLoaded', () => {
    renderFavorites();
});

function renderFavorites() {
    const favoritesGrid = document.getElementById('favorites-grid');
    const noFavoritesText = document.getElementById('no-favorites');
    
    if (!favoritesGrid) return;
    
    let currentFavorites = JSON.parse(localStorage.getItem('cloud_favorites')) || [];
    
    if (currentFavorites.length === 0) {
        favoritesGrid.style.display = 'none';
        if (noFavoritesText) noFavoritesText.style.display = 'block';
        return;
    }
    
    if (noFavoritesText) noFavoritesText.style.display = 'none';
    favoritesGrid.style.display = 'grid';
    favoritesGrid.innerHTML = '';
    
    const allProducts = typeof getProducts === 'function' ? getProducts() : [];
    
    currentFavorites.forEach(id => {
        const p = allProducts.find(product => product.id === id);
        if (p) {
            favoritesGrid.innerHTML += createCardHTML(p);
        }
    });

    // Animate in
    gsap.fromTo('.premium-card', 
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, stagger: 0.1, ease: 'power3.out', clearProps: "transform" }
    );
}

// Override toggleFavorite to also re-render the grid if we are on the favorites page
const originalToggleFavorite = window.toggleFavorite;
window.toggleFavorite = function(id, btnElement) {
    if (originalToggleFavorite) {
        originalToggleFavorite(id, btnElement);
        // After toggling, re-render the grid so the removed item disappears
        const favoritesGrid = document.getElementById('favorites-grid');
        if (favoritesGrid) {
            // Check if it's still in the list. If not, re-render
            let currentFavorites = JSON.parse(localStorage.getItem('cloud_favorites')) || [];
            if (!currentFavorites.includes(id)) {
                // Add a little exit animation for the specific card
                const card = btnElement.closest('.premium-card');
                if (card) {
                    gsap.to(card, {
                        opacity: 0, scale: 0.8, duration: 0.3, onComplete: () => {
                            renderFavorites();
                        }
                    });
                } else {
                    renderFavorites();
                }
            }
        }
    }
};
