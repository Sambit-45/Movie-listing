const movies = [
    {
        title: "Movie 1",
        genre: "Action",
        releaseYear: 2020,
        poster: "https://example.com/movie1.jpg",
        rating: 4.5,
    },
    {
        title: "Movie 2",
        genre: "Comedy",
        releaseYear: 2019,
        poster: "https://example.com/movie2.jpg",
        rating: 3.8,
    },
    // Add more movie data
];

// Function to generate movie cards
function generateMovieCards(movies) {
    const movieList = document.getElementById("movie-list");
    movieList.innerHTML = "";

    movies.forEach((movie) => {
        const movieCard = document.createElement("div");
        movieCard.classList.add("movie-card");

        movieCard.innerHTML = `
            <img src="${movie.poster}" alt="${movie.title}">
            <h2>${movie.title}</h2>
            <p>Genre: ${movie.genre}</p>
            <p>Release Year: ${movie.releaseYear}</p>
            <div class="rating">
                ${Array(5)
                    .fill("")
                    .map((_, i) => `<span>${i < movie.rating ? "★" : "☆"}</span>`)
                    .join("")}
                <p>${movie.rating.toFixed(1)}</p>
            </div>
        `;

        movieList.appendChild(movieCard);
    });
}

generateMovieCards(movies);

// Search functionality
document.getElementById("search-bar").addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filteredMovies = movies.filter((movie) => movie.title.toLowerCase().includes(searchTerm));
    generateMovieCards(filteredMovies);
});