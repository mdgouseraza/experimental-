document.addEventListener('DOMContentLoaded', function() {
    // Crypto data
    const cryptoData = [
        { id: 1, name: 'Bitcoin', symbol: 'BTC', price: 43256.78, change: 2.34, volume: 28456789012, rank: 1 },
        { id: 2, name: 'Ethereum', symbol: 'ETH', price: 2345.67, change: 1.56, volume: 14567890123, rank: 2 },
        { id: 3, name: 'Cardano', symbol: 'ADA', price: 0.56, change: -0.78, volume: 5678901234, rank: 3 },
        { id: 4, name: 'Solana', symbol: 'SOL', price: 102.34, change: 5.67, volume: 3456789012, rank: 4 },
        { id: 5, name: 'Polkadot', symbol: 'DOT', price: 7.89, change: -1.23, volume: 1234567890, rank: 5 },
        { id: 6, name: 'Dogecoin', symbol: 'DOGE', price: 0.078, change: 3.45, volume: 987654321, rank: 6 },
        { id: 7, name: 'Chainlink', symbol: 'LINK', price: 14.56, change: 0.89, volume: 876543210, rank: 7 },
        { id: 8, name: 'Polygon', symbol: 'MATIC', price: 0.89, change: -2.34, volume: 765432109, rank: 8 },
        { id: 9, name: 'Litecoin', symbol: 'LTC', price: 67.89, change: 1.12, volume: 654321098, rank: 9 },
        { id: 10, name: 'Uniswap', symbol: 'UNI', price: 6.45, change: -0.56, volume: 543210987, rank: 10 }
    ];

    // DOM Elements
    const searchInput = document.getElementById('searchInput');
    const searchButton = document.getElementById('searchButton');
    const refreshButton = document.getElementById('refreshButton');
    const tableView = document.getElementById('tableView');
    const cardView = document.getElementById('cardView');
    const cryptoTableBody = document.getElementById('cryptoTableBody');
    const cardsContainer = document.getElementById('cardsContainer');
    const searchResults = document.getElementById('searchResults');
    const loadingIndicator = document.getElementById('loadingIndicator');
    const tableContainer = document.querySelector('.table-container');

    // Initial render
    renderTable();
    renderCards();
    
    // Search functionality
    searchButton.addEventListener('click', performSearch);
    searchInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') performSearch();
    });

    // View toggle
    tableView.addEventListener('click', function() {
        tableView.classList.add('active');
        cardView.classList.remove('active');
        tableContainer.style.display = 'block';
        cardsContainer.style.display = 'none';
    });

    cardView.addEventListener('click', function() {
        cardView.classList.add('active');
        tableView.classList.remove('active');
        tableContainer.style.display = 'none';
        cardsContainer.style.display = 'grid';
    });

    // Refresh button
    refreshButton.addEventListener('click', function() {
        showLoading();
        
        // Simulate data refresh
        setTimeout(() => {
            // In a real app, you would fetch new data from API here
            hideLoading();
            
            // Add visual feedback
            refreshButton.style.transform = 'rotate(360deg)';
            refreshButton.style.transition = 'transform 0.5s ease';
            
            setTimeout(() => {
                refreshButton.style.transform = 'rotate(0deg)';
            }, 500);
        }, 1000);
    });

    // Render table with proper alignment
    function renderTable() {
        cryptoTableBody.innerHTML = '';
        
        cryptoData.forEach(coin => {
            const row = document.createElement('tr');
            row.classList.add('crypto-row');
            
            const changeClass = coin.change >= 0 ? 'positive' : 'negative';
            const changeIcon = coin.change >= 0 ? '↑' : '↓';
            
            row.innerHTML = `
                <td class="text-right">${coin.rank}</td>
                <td class="coin-col">
                    <div class="coin-logo">${coin.symbol.charAt(0)}</div>
                    <div class="coin-info">
                        <span class="coin-name">${coin.name}</span>
                        <span class="coin-symbol">${coin.symbol}</span>
                    </div>
                </td>
                <td class="price text-right">$${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</td>
                <td class="change text-right ${changeClass}">${changeIcon} ${Math.abs(coin.change).toFixed(2)}%</td>
                <td class="volume text-right">$${(coin.volume / 1000000000).toFixed(2)}B</td>
                <td><div class="table-sparkline"><div class="table-sparkline-line"></div></div></td>
            `;
            
            cryptoTableBody.appendChild(row);
        });
    }

    // Render cards with proper alignment
    function renderCards() {
        cardsContainer.innerHTML = '';
        
        cryptoData.forEach(coin => {
            const card = document.createElement('div');
            card.classList.add('crypto-card');
            card.setAttribute('data-coin-id', coin.id);
            
            const changeClass = coin.change >= 0 ? 'positive' : 'negative';
            const changeIcon = coin.change >= 0 ? '↑' : '↓';
            
            card.innerHTML = `
                <div class="card-header">
                    <div class="card-rank">#${coin.rank}</div>
                    <div class="card-sparkline">
                        <div class="table-sparkline"><div class="table-sparkline-line"></div></div>
                    </div>
                </div>
                <div class="card-coin">
                    <div class="coin-logo card-logo">${coin.symbol.charAt(0)}</div>
                    <div class="coin-info">
                        <span class="coin-name">${coin.name}</span>
                        <span class="coin-symbol">${coin.symbol}</span>
                    </div>
                </div>
                <div class="card-price">$${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div class="card-change ${changeClass}">${changeIcon} ${Math.abs(coin.change).toFixed(2)}%</div>
                <div class="card-volume">24h Volume: $${(coin.volume / 1000000000).toFixed(2)}B</div>
            `;
            
            cardsContainer.appendChild(card);
        });
    }

    // Perform search
    function performSearch() {
        const query = searchInput.value.trim().toLowerCase();
        
        if (!query) {
            clearSearch();
            return;
        }
        
        showLoading();
        
        // Simulate API search delay
        setTimeout(() => {
            const results = cryptoData.filter(coin => 
                coin.name.toLowerCase().includes(query) || 
                coin.symbol.toLowerCase().includes(query)
            );
            
            hideLoading();
            displaySearchResults(results, query);
        }, 600);
    }

    // Display search results with proper alignment
    function displaySearchResults(results, query) {
        // Hide main content
        tableContainer.style.display = 'none';
        cardsContainer.style.display = 'none';
        
        // Clear previous results
        searchResults.innerHTML = '';
        
        if (results.length === 0) {
            searchResults.innerHTML = `
                <div class="search-result-card">
                    <div class="result-header">
                        <div class="result-title">No results found for "${query}"</div>
                        <button class="close-results" id="closeResults">&times;</button>
                    </div>
                    <p>Try searching with a different term or check the spelling.</p>
                </div>
            `;
        } else {
            let resultsHTML = `
                <div class="search-result-card">
                    <div class="result-header">
                        <div class="result-title">${results.length} result${results.length === 1 ? '' : 's'} for "${query}"</div>
                        <button class="close-results" id="closeResults">&times;</button>
                    </div>
            `;
            
            results.forEach((coin, index) => {
                const changeClass = coin.change >= 0 ? 'positive' : 'negative';
                const changeIcon = coin.change >= 0 ? '↑' : '↓';
                const separator = index < results.length - 1 ? '<hr style="margin: 20px 0; border: none; border-top: 1px solid rgba(255, 255, 255, 0.1);">' : '';
                
                resultsHTML += `
                    <div class="result-coin">
                        <div class="coin-col" style="margin-bottom: 16px;">
                            <div class="coin-logo">${coin.symbol.charAt(0)}</div>
                            <div class="coin-info">
                                <span class="coin-name">${coin.name}</span>
                                <span class="coin-symbol">${coin.symbol} • Rank #${coin.rank}</span>
                            </div>
                        </div>
                        <div style="display: flex; justify-content: space-between; align-items: center;">
                            <div style="text-align: right;">
                                <div class="card-price" style="font-size: 20px; margin-bottom: 4px;">$${coin.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                                <div class="card-change ${changeClass}" style="display: inline-flex; justify-content: flex-end;">${changeIcon} ${Math.abs(coin.change).toFixed(2)}%</div>
                            </div>
                            <div class="card-volume" style="text-align: right;">Vol: $${(coin.volume / 1000000000).toFixed(2)}B</div>
                        </div>
                    </div>
                    ${separator}
                `;
            });
            
            resultsHTML += '</div>';
            searchResults.innerHTML = resultsHTML;
        }
        
        // Show results container
        searchResults.style.display = 'block';
        
        // Add event listener to close button
        document.getElementById('closeResults').addEventListener('click', clearSearch);
    }

    // Clear search
    function clearSearch() {
        searchInput.value = '';
        searchResults.style.display = 'none';
        
        // Restore the previous view
        if (tableView.classList.contains('active')) {
            tableContainer.style.display = 'block';
            cardsContainer.style.display = 'none';
        } else {
            tableContainer.style.display = 'none';
            cardsContainer.style.display = 'grid';
        }
    }

    // Show loading indicator
    function showLoading() {
        loadingIndicator.style.display = 'flex';
        cryptoTableBody.innerHTML = '';
        cardsContainer.innerHTML = '';
    }

    // Hide loading indicator
    function hideLoading() {
        loadingIndicator.style.display = 'none';
    }

    // Add hover animations to cards
    document.addEventListener('mouseover', function(e) {
        if (e.target.closest('.crypto-card')) {
            const card = e.target.closest('.crypto-card');
            card.style.transition = 'all 0.3s ease';
        }
    });

    // Initialize with table view
    tableView.click();
});