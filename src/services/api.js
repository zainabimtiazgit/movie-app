const API_KEy = "ff4c17a59593c27539ab80dc8f154c07";
const BASE_URL ="https://api.themoviedb.org/3";
 export const getPopularMovies = async () => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEy}`);
    const data = await response.json()
    return data.results
 };

 export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEy}&query=${encodeURIComponent(query)}`);
    const data = await response.json()
    return data.results
 };