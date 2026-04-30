document.addEventListener('DOMContentLoaded', function() {
    const gameCards = document.querySelectorAll('.game-card');
    
    gameCards.forEach(card => {
        card.addEventListener('click', function() {
            const gameName = this.getAttribute('data-game');
            if (gameName) {
                window.location.href = `pages/${gameName}.html`;
            }
        });
    });
});
