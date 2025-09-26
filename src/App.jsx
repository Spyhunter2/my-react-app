import './css/App.css'
import Home from './pages/Home' // Importing the Home component from pages folder 
import {Routes, Route} from "react-router-dom" // Importing Routes and Route from react-router-dom for routing
import Favorites from './pages/Favorites';
import NavBar from './components/NavBar'; // Importing the NavBar component from components folder
import {MovieProvider} from "./context/MovieContext.jsx";
function App() // Component: A funtion in JavaScript that returns JSX
{

  return (
    <MovieProvider>
      <NavBar/> {/* Rendering the NavBar component */}
     <main className = "main-content">
      <Routes>
        <Route path = "/" element = {<Home/>}/> {/* Defining the route for the Home component */}
        <Route path = "/Favorites" element = {<Favorites/>}/> {/* Defining the route for the Favorites component */} 
      </Routes> {/* Defining the routes for the application */}
     </main>  {/*(<> & </>) Fragment: A way to group multiple elements without adding extra nodes to the DOM */}
     </MovieProvider>
   
  );

}

export default App
