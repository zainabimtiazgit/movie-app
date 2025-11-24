
import './css/App.css';
import Home from './pages/Home';
import Favourite from './pages/Favourite';
import NavBar from './components/Navbar';
import OfflineMovies from './pages/offlineMovies';
import { MovieProvider } from './context/MovieContext';
import {Routes, Route} from 'react-router-dom'
function App() {
  

  return (
    <MovieProvider>
      <NavBar></NavBar>
    <main className='main-content'>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/favourite" element={<Favourite/>}/>
        <Route path="/offlineMovies" element={<OfflineMovies/>}/>
      </Routes>
    </main>
    </MovieProvider>
  );
}

export default App
