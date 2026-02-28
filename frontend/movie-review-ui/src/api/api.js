import axios from "axios";

export const api = axios.create({
    baseURL: "/api", // Backend ilə eyni portda işləyir
});

export const endpoints = {
    movies: "/Movie",
    movieById: (id) => `/Movie/${id}`,
    comments: "/Comment",
    commentById: (id) => `/Comment/${id}`,
};
