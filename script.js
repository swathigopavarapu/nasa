const apiKey = "Kymu58LXws92WQfTzBamhFfOK6qAIzwoRSmEeukS"; 
const currentImageContainer = document.getElementById("current-image-container");
const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search-input");
const searchHistory = document.getElementById("search-history");

// Load current image on page load
window.onload = () => {
  getCurrentImageOfTheDay();
  loadSearchHistory();
};

// Fetch current image
async function getCurrentImageOfTheDay() {
  const currentDate = new Date().toISOString().split("T")[0];
  await getImage(currentDate);
}

// Fetch image for specific date
async function getImageOfTheDay(date) {
  await getImage(date);
  saveSearch(date);
  addSearchToHistory();
}

// Fetch image helper
async function getImage(date) {
  try {
    const res = await fetch(`https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`);
    const data = await res.json();

    currentImageContainer.innerHTML = `
      <h2>Picture On ${date}</h2>
      <img src="${data.url}" alt="${data.title}">
      <h3>${data.title}</h3>
      <p>${data.explanation}</p>
    `;
  } catch (err) {
    currentImageContainer.innerHTML = `<p style="color:red;">Error fetching data. Please try again.</p>`;
  }
}

// Save search date to localStorage
function saveSearch(date) {
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  if (!searches.includes(date)) {
    searches.push(date);
    localStorage.setItem("searches", JSON.stringify(searches));
  }
}

// Add searches to history list
function addSearchToHistory() {
  searchHistory.innerHTML = "";
  let searches = JSON.parse(localStorage.getItem("searches")) || [];
  searches.forEach(date => {
    let li = document.createElement("li");
    li.textContent = date;
    li.addEventListener("click", () => getImage(date));
    searchHistory.appendChild(li);
  });
}

// Load search history on start
function loadSearchHistory() {
  addSearchToHistory();
}

// Form submit
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const date = searchInput.value;
  if (date) {
    getImageOfTheDay(date);
  }
});
