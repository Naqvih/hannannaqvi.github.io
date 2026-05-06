const randomUrl = "https://uselessfacts.jsph.pl/api/v2/facts/random";
const todayUrl = "https://uselessfacts.jsph.pl/api/v2/facts/today";

function getRandomFact() {
  fetch(randomUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch a fact");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("factText").innerText = data.text;
    })
    .catch(error => {
      document.getElementById("factText").innerText = "Error: " + error.message;
    });
}

function getTodayFact() {
  fetch(todayUrl)
    .then(response => {
      if (!response.ok) {
        throw new Error("Failed to fetch today's fact");
      }
      return response.json();
    })
    .then(data => {
      document.getElementById("todayFact").innerText = data.text;
    })
    .catch(error => {
      document.getElementById("todayFact").innerText = "Error: " + error.message;
    });
}

function saveFavorite(elementId) {
    const factText = document.getElementById(elementId).innerText;
  
    if (!factText || factText.includes("Click the button")) {
      alert("No fact to save!");
      return;
    }
  
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    if (!favorites.includes(factText)) {
      favorites.push(factText);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert("Saved to favorites!");
    } else {
      alert("Already favorited!");
    }
  }
  
  function displayFavorites() {
    const container = document.getElementById("favoritesList");
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  
    if (favorites.length === 0) {
      container.innerHTML = "<p class='text-center'>No favorites yet.</p>";
      return;
    }
  
    container.innerHTML = "";
  
    favorites.forEach((fact, index) => {
      container.innerHTML += `
        <div class="col-md-4 mb-3">
          <div class="card p-3 shadow">
            <p>${fact}</p>
            <button class="btn btn-danger" onclick="removeFavorite(${index})">
              Remove ❌
            </button>
          </div>
        </div>
      `;
    });
  }
  
  function removeFavorite(index) {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
    favorites.splice(index, 1);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
  }