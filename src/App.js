import { BrowserRouter, Routes, Route } from 'react-router-dom';

import "bootstrap/dist/css/bootstrap.min.css";
import './App.css';
import { AuthProvider } from './context/AuthContext';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Works from './pages/Works';
import Blog from './pages/Blog';
import BlogSingle from './pages/BlogSingle';
import Contact from './pages/Contact';
import Page from './pages/Page';
import AddRecipe from './pages/AddRecipe';

// Vježbe
import Posts from "./components/vjezbe/Posts";
import Users from './components/vjezbe/Users';

// Recepti

import Recepti from './pages/Recepti';
import ReceptiSingle from './pages/ReceptiSingle';

// Dashboard
import Prijava from './dashboard/Prijava';
import Registracija from './dashboard/Registracija';
import Profil from './dashboard/Profil';


function App() {
  return (
    <BrowserRouter basename="/jharaminec">
      <AuthProvider>
        <Header />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/blog" element={<Blog />} />
          <Route path='/blog/:slug' element={<BlogSingle />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Posts" element={<Posts />} />
          <Route path="/Users" element={<Users />} />
          <Route path='/recipes' element={<Recepti />} />
          <Route path='/recipes/:slug' element={<ReceptiSingle />} />
          <Route path="/dodaj-recept" element={ <ProtectedRoute> <AddRecipe /> </ProtectedRoute> } />

          <Route path="/privatnost" element={<Page pageID="557" />} />
          <Route path="/kolacici" element={<Page pageID="560" />} />
          <Route path="/o_nama" element={<Page pageID="576" />} />
          <Route path="/prijava" element={<Prijava />} />
          <Route path="/registracija" element={<Registracija />} />
          <Route path="/profil" element={<Profil />} />
          <Route path="/josip-plemeniti-haraminec" element={<Page pageID="234" />} />
        </Routes>

        <Footer />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
