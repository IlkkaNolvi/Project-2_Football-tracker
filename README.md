# Football Tracker Pro ⚽

A dynamic, single-page web application for tracking football leagues, standings, and match results across the globe. Built with vanilla JavaScript using modern AJAX workflow.

## 🚀 Features

* **Global Search:** Search for leagues by country name (e.g., "England", "Spain").
* **Quick Access:** Popular countries are available immediately on the home screen.
* **Detailed Standings:** View rank, points, and form for teams in a selected league (Season 2023).
* **Match History:** Click on any team in the standings table to reveal their last 5 match results.
* **Responsive UI:** A mobile-friendly layout built with CSS Grid and Flexbox.
* **Error Handling:** User-friendly error messages and loading indicators.

## 🛠️ Technologies Used

* **HTML5 & CSS3:** Semantic markup and custom styling (no external CSS frameworks).
* **JavaScript (ES6+):**
    * `async/await` syntax for clean asynchronous code.
    * DOM manipulation for dynamic content rendering.
    * Fetch API for data retrieval.
* **API:** [API-Football (v3)](https://www.api-football.com/).

## ⚙️ Setup & Installation

To run this project locally, follow these steps:

1.  **Clone or Download** this repository to your local machine.
2.  **Get an API Key**:
    * Register at [API-Football (Dashboard)](https://dashboard.api-football.com/).
    * Copy your API Key from the dashboard.
3.  **Configure the Key**:
    * Open `script.js` in your code editor.
    * Paste your key into the `apiKey` variable on line 2:
        ```javascript
        const apiKey = "YOUR_API_KEY_HERE";
        ```
4.  **Run the App**:
    * Open `index.html` in any modern web browser.

## ⚠️ API Configuration & Limits

This project uses the **API-Football Free Plan**. Please be aware of the following limitations:

* **Request Limit:** The free plan is strictly limited to **100 requests per day**.
* **Data Availability:** To ensure data stability on the free tier, the application is hardcoded to fetch data from **Season 2023**. Live data for the current season is restricted behind a paywall.
* **Filtering:** The "Last 5 matches" logic is implemented via **client-side JavaScript filtering**, as the API's server-side filtering parameters are not available on the free plan.

## 📝 Reflection & Learning

This project was built to demonstrate proficiency in handling external data sources. Key learning outcomes include:

* **Asynchronous JavaScript:** Moving away from "Callback Hell" by utilizing modern `async` and `await` patterns for better code readability.
* **API Authentication:** Implementing proper header-based authentication (`x-apisports-key`).
* **DOM Manipulation:** Learning how to dynamically generate HTML elements based on JSON data structures.
* **Error Handling:** Implementing "defensive coding" to handle network errors, empty results, and API restrictions gracefully without breaking the UI.

---
*Project created for Dynamic Web Applications with Javascript Course Project-Assignment.*