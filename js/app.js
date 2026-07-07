// App State
let globalCoinsArray = [];


// Rendering Engine (DOM Manipulation)
function renderCoins(coinsToDisplay){
    const container = document.getElementById('coins-container');

    // 1. Clear out previous elements
    container.innerHTML = '';

    // 2. Handle empty results state safely
    if (coinsToDisplay.length === 0){ // or maybe globalCoinsArray.length === 0
        container.innerHTML = `<p class="no-results">No coins match your result.</p>`;
        return;
    }

    //3. Loop and insert new HTML string injection
    coinsToDisplay.forEach(coin => {
        const priceChange = coin.price_change_percentage_24h;
        const changeClass = priceChange >= 0 ? 'text-green' : 'text-red';

        const cardHTML = `
            <div class="coin-card">
                <h3>${coin.name} (${coin.symbol.toUpperCase()})</h3>
                <p>Price: $${coin.current_price.toLocaleString()}</p>
                <p class="${changeClass}">24h Change: ${priceChange.toFixed(2)}%</p>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', cardHTML);
    });
}


// A. Fetch data on page load
async function fetchCryptoData(){
    try{
        // Show a loading text while fetching data
        const container = document.getElementById('coins-container');
        container.innerHTML = `<p class="loading">Loading...</p>`;

        // Fetch data through API
        const response = await fetch('https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&per_page=10&page=1');
        const data = await response.json();

        globalCoinsArray = data; // Save the fetch data to app state memory
        renderCoins(globalCoinsArray); // Render the initial 10 coins in DOM
    } catch (error) {
        console.error('Error fetching coins data:', error);
        container.innerHTML = `<p class="error">Failed to load coins data.</p>`;
    }
}

// B. Filter data when the user types
const searchInput = document.getElementById('search-box');
searchInput.addEventListener('input', event => {
    const searchTerm = event.target.value.toLowerCase();

    // Filter local state array without fetching again
    const filteredResults = globalCoinsArray.filter(coin => {
        return coin.name.toLowerCase().includes(searchTerm) || coin.symbol.toLowerCase().includes(searchTerm);
    });

    // Pass the smaller, filtered array to the rendering engine
    renderCoins(filteredResults);
});

// Fire off the application init
fetchCryptoData();
