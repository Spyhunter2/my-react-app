import MovieCard from "../components/MovieCard";
import {useState, useEffect} from "react"; /* Importing useState hook from React to manage state in the component */
import '../css/Home.css'
import {searchMovies, getPopularMovies} from "../services/api"; 
function Home() 
{
    const [searchQuery, setSearchQuery] = useState(""); /* State variable to hold the search query input by the user */
    const [movies, setMovies] = useState([]); {/* State variable to hold the list of movies fetched from the API */}
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    
    useEffect(() => {
        const loadPopularMovies = async () => {
            try {
                const popularMovies = await getPopularMovies(); 
                setMovies(popularMovies); 
            } catch (err) {
                console.error(err);
                setError("Failed to fetch movies. Please try again later.");
            }
            finally {
                setLoading(false)
            }
        };
        loadPopularMovies();
    }, []); /* useEffect hook to perform side effects in the component, here it runs once when the component mounts */

    const handleSearch = async (e) => {
    e.preventDefault(); // Preventing thhgoe default form submission behavior
    if(!searchQuery.trim()) return
    if(loading) return
    setLoading(true)
    try {
        const searchResults = await searchMovies(searchQuery)
        setMovies(searchResults)
        setError(null)
    } catch (err) {
        console.log(err)
        setError("Failed to fetch search results. Please try again later.")
    } finally {
        setLoading(false)
    }
    setSearchQuery("");
};

// Function to handle the search action when the form is submitted */}
{/* State is something where once its updated it will re render the component to show the new state */}
return (
    <div className = "home">
        <form onSubmit={handleSearch} className = "search-form"> 
            <input type = "text" 
            placeholder = "Search for movies..." 
            className = "search-input"
            value = {searchQuery} // Binding the input value to the searchQuery state 
            onChange = {(e) => setSearchQuery(e.target.value)} //* Updating the searchQuery state whenever the input value changes */}
            />{/* Input field for searching movies and input tag is self closing meaning no </input>*/}
            <button type = "submit" className = "search-button">Search</button> {/* Button to submit the search form */}
        </form>

        {error && <div className = "error">{error}</div>} 
        {loading ? (
            <div className = "loading">Loading...</div>
        ) : (
            <div className="movie-grid">
            {movies.map ((movie) =>
                (
                    <MovieCard movie = {movie} key={movie.id}/> 
                )
                )}
                  {/* Using map to iterate over the movies array and render MovieCard for each movie */}
        </div>
         )} {/* Using key prop to help React identify which items have changed, are added, or are removed */}
    </div>
    );
}

export default Home; /* Exporting the Home component so it can be used in other files */