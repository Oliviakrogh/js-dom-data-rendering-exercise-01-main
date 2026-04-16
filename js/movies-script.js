"use strict";

const movies = [
    {
        id : 1,
        title : "Inception",
        genre : "science-fiction",
        year : 2010,
        duration : 2.28,
        img : "img/inception.webp",
        url: "https://www.imdb.com/title/tt1375666/"
    },
    {
        id : 2,
        title : "The Dark Knight",
        genre : "action",
        year : 2008,
        duration : 2.32,
        img : "img/dark-knight.webp",
        url: "https://www.imdb.com/title/tt0468569/"
    },
    {
        id : 3,
        title : "Forrest Gump",
        genre : "drama",
        year : 1994,
        duration : 2.22,
        img : "img/forrest-gump.webp",
        url: "https://www.imdb.com/title/tt0109830/"
    },

    {
        id : 4,
        title : "Superbad",
        genre : "comedy",
        year : 2007,
        duration : 2.16,
        img : "img/superbad.webp",
        url: "https://www.imdb.com/title/tt0829482/"

    },

    {
        id : 5,
        title : "It",
        genre : "horror",
        year : 2017,
        duration : 2.15,
        img : "img/it.webp",
        url: "https://www.imdb.com/title/tt1396484/"
    }
];


const moviesContainer = document.querySelector("#movies-container");

moviesContainer.innerHTML += "";
movies.forEach((item) => {
    moviesContainer.innerHTML += `
        <article>
        <h2>${item.title}</h2>
        <p>Genre: ${item.genre}</p>
        <p>Year: ${item.year}</p>
        <p>Duration: ${item.duration} hours</p>
        <img src="${item.img}" alt="${item.title}">
        <a href="${item.url}" target="_blank">View on IMDb</a>
        </article>`
});

displayMovies(movies);