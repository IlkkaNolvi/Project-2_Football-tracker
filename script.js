// --- CONFIGURATION ---
const apiKey = "ac7729d2216ed69d7ebb1182f4437814"; // YOUR_API_KEY_HERE
const baseUrl = "https://v3.football.api-sports.io"; 

// --- DOM ELEMENTS ---
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultsDiv = document.getElementById('results');
const loadingDiv = document.getElementById('loading');
const errorDiv = document.getElementById('errorMessage');

// --- INITIALIZATION ---
// Run this when the page loads to show content immediately
document.addEventListener('DOMContentLoaded', () => {
    showFeaturedCountries();
});

// --- EVENT LISTENERS ---
searchBtn.addEventListener('click', () => {
    const query = searchInput.value.trim();
    if (query) {
        fetchLeaguesByCountry(query);
    }
});

// Allow pressing "Enter" in the search box
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const query = searchInput.value.trim();
        if (query) fetchLeaguesByCountry(query);
    }
});

// --- FEATURE 0: SHOW INITIAL CONTENT ---
function showFeaturedCountries() {
    resultsDiv.innerHTML = '';
    
    const title = document.createElement('h2');
    title.textContent = "Quick Access - Popular Countries";
    resultsDiv.appendChild(title);

    const countries = ["England", "Spain", "Germany", "Italy", "France"];
    
    const grid = document.createElement('div');
    grid.className = "card-grid";

    countries.forEach(country => {
        const card = document.createElement('div');
        card.className = "card";
        // Just a simple flag icon or soccer ball for visual
        card.innerHTML = `<span>⚽</span> <strong>${country}</strong>`;
        
        // Re-use the existing fetch function
        card.onclick = () => {
            searchInput.value = country; // Update search box
            fetchLeaguesByCountry(country);
        };
        
        grid.appendChild(card);
    });

    resultsDiv.appendChild(grid);
}

// --- FEATURE 1: FETCH LEAGUES BY COUNTRY ---
async function fetchLeaguesByCountry(country) {
    showLoading(true);
    clearError();
    resultsDiv.innerHTML = ''; 

    try {
        const url = `${baseUrl}/leagues?country=${country}`;
        
        const response = await fetch(url, {
            "method": "GET",
            "headers": { "x-apisports-key": apiKey }
        });

        const data = await response.json();

        if (data.results === 0) {
            throw new Error(`No leagues found for: ${country}. Try "England" or "Finland".`);
        }

        renderLeaguesList(data.response);

    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

function renderLeaguesList(leaguesData) {
    const title = document.createElement('h2');
    title.textContent = "Select a League";
    resultsDiv.appendChild(title);

    const grid = document.createElement('div');
    grid.className = "card-grid";

    leaguesData.forEach(item => {
        const league = item.league;
        
        const card = document.createElement('div');
        card.className = "card";
        card.innerHTML = `
            <img src="${league.logo}" alt="${league.name}">
            <strong>${league.name}</strong>
        `;
        
        // On click: Fetch standings for this league
        card.onclick = () => fetchStandings(league.id, league.name);
        
        grid.appendChild(card);
    });

    resultsDiv.appendChild(grid);
    addBackButton(showFeaturedCountries); // Back goes to home
}

// --- FEATURE 2: FETCH STANDINGS ---
async function fetchStandings(leagueId, leagueName) {
    showLoading(true);
    resultsDiv.innerHTML = ''; 

    try {
        // Use season 2023 for reliable historical data on free plan
        const season = 2023;
        const url = `${baseUrl}/standings?league=${leagueId}&season=${season}`;

        const response = await fetch(url, {
            "method": "GET",
            "headers": { "x-apisports-key": apiKey }
        });

        const data = await response.json();

        if (data.results === 0) {
            throw new Error("No standings available for this season.");
        }

        const standings = data.response[0].league.standings[0];
        renderStandingsTable(standings, leagueName);

    } catch (error) {
        showError(error.message);
        addBackButton(() => fetchLeaguesByCountry(searchInput.value)); 
    } finally {
        showLoading(false);
    }
}

function renderStandingsTable(standings, leagueName) {
    const title = document.createElement('h2');
    title.textContent = `${leagueName} (Standings 2023)`;
    resultsDiv.appendChild(title);

    const table = document.createElement('table');
    table.className = "standings-table";

    // Table Header
    table.innerHTML = `
        <thead>
            <tr>
                <th>#</th>
                <th>Team</th>
                <th>Points</th>
                <th>Form</th>
            </tr>
        </thead>
    `;

    // Table Body
    const tbody = document.createElement('tbody');
    
    standings.forEach(rank => {
        const row = document.createElement('tr');
        
        row.innerHTML = `
            <td class="rank-cell">${rank.rank}</td>
            <td class="team-cell">
                <img src="${rank.team.logo}" width="25">
                ${rank.team.name}
            </td>
            <td style="font-weight:bold;">${rank.points}</td>
            <td>${rank.form || '-'}</td>
        `;

        // Click row to see matches
        row.onclick = () => getMatches(rank.team.id, rank.team.name);

        tbody.appendChild(row);
    });

    table.appendChild(tbody);
    resultsDiv.appendChild(table);
    
    addBackButton(() => fetchLeaguesByCountry(searchInput.value));
}

// --- FEATURE 3: FETCH & RENDER MATCHES ---
async function getMatches(teamId, teamName) {
    showLoading(true);
    resultsDiv.innerHTML = ''; 

    try {
        // Using season 2023 to match the standings data
        const url = `${baseUrl}/fixtures?team=${teamId}&season=2023`;

        const response = await fetch(url, {
            "method": "GET",
            "headers": { "x-apisports-key": apiKey }
        });

        const data = await response.json();
        
        // Client-side filtering: Get last 5 matches
        const allMatches = data.response;
        const recentMatches = allMatches.slice(-5).reverse();

        renderMatchesList(recentMatches, teamName);

    } catch (error) {
        showError(error.message);
    } finally {
        showLoading(false);
    }
}

function renderMatchesList(matches, teamName) {
    const title = document.createElement('h2');
    title.textContent = `Recent Matches: ${teamName}`;
    resultsDiv.appendChild(title);

    if (matches.length === 0) {
        resultsDiv.innerHTML += "<p>No match data found.</p>";
    } else {
        matches.forEach(item => {
            const fixture = item.fixture;
            const home = item.teams.home;
            const away = item.teams.away;
            const goals = item.goals;
            const date = new Date(fixture.date).toLocaleDateString('en-GB'); // UK format

            const div = document.createElement('div');
            div.className = "match-card";

            div.innerHTML = `
                <div style="font-size: 0.9rem; color: #666;">${date}</div>
                <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-weight:bold;">${home.name}</span>
                    <span class="match-score">${goals.home} - ${goals.away}</span>
                    <span style="font-weight:bold;">${away.name}</span>
                </div>
            `;
            resultsDiv.appendChild(div);
        });
    }

    addBackButton(() => {
        // Just reload the featured content or clear search
        searchInput.value = '';
        showFeaturedCountries();
    });
}

// --- HELPER FUNCTIONS ---
function showLoading(state) {
    loadingDiv.className = state ? '' : 'hidden';
}

function showError(msg) {
    errorDiv.textContent = msg;
    errorDiv.classList.remove('hidden');
}

function clearError() {
    errorDiv.classList.add('hidden');
}

function addBackButton(callback) {
    const btn = document.createElement('button');
    btn.textContent = "⬅ Back";
    btn.className = "back-btn"; // Add specific class for styling
    btn.onclick = callback;
    resultsDiv.appendChild(btn);
}