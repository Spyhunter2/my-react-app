import '../css/Favorites.css' /* Importing CSS file for styling the Favorites component */
import {useMovieContext} from "../context/MovieContext"
import MovieCard from '../components/MovieCard'
function Favorites() 
{
    const {favorites} = useMovieContext();

    if (favorites) {
        return (
            <div className = "favorites">
                <h2>Your Favorites</h2>
                    <div className="movie-grid">
                    {favorites.map ((movie) =>
                        (
                            <MovieCard movie = {movie} key={movie.id}/> 
                        )
                        )}
                    </div>
            </div>
            );
    }
    
    return <div className="favorites-empty">
        <h2>No favorites added yet!</h2>
        <p>Start adding some films you bum.</p>
    </div>
}

export default Favorites; /* Exporting the Favorites component so it can be used in other files */