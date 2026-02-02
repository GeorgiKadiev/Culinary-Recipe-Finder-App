import React, { useState, createContext, useContext } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, useNavigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider, useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardContent, CardMedia, TextField, Button, CircularProgress, Chip, IconButton, Dialog, DialogContent, Snackbar, Alert } from '@mui/material';
import { Search, Favorite, FavoriteBorder, Restaurant, Close } from '@mui/icons-material';

// Styling
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=Source+Sans+3:wght@300;400;600&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  body {
    font-family: 'Source Sans 3', sans-serif;
    background: linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%);
    color: #f5f5f5;
    overflow-x: hidden;
  }
  
  .app-container {
    min-height: 100vh;
    position: relative;
  }
  
  /* Decorative background elements */
  .app-container::before {
    content: '';
    position: fixed;
    top: -50%;
    right: -20%;
    width: 800px;
    height: 800px;
    background: radial-gradient(circle, rgba(255, 107, 53, 0.08) 0%, transparent 70%);
    border-radius: 50%;
    animation: float 20s ease-in-out infinite;
    z-index: 0;
  }
  
  .app-container::after {
    content: '';
    position: fixed;
    bottom: -30%;
    left: -15%;
    width: 600px;
    height: 600px;
    background: radial-gradient(circle, rgba(255, 182, 46, 0.06) 0%, transparent 70%);
    border-radius: 50%;
    animation: float 15s ease-in-out infinite reverse;
    z-index: 0;
  }
  
  @keyframes float {
    0%, 100% { transform: translate(0, 0) rotate(0deg); }
    33% { transform: translate(30px, -30px) rotate(120deg); }
    66% { transform: translate(-20px, 20px) rotate(240deg); }
  }
  
  /* Header */
  .header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(26, 26, 26, 0.95);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    padding: 1.5rem 0;
    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.3);
  }
  
  .header-content {
    max-width: 1400px;
    margin: 0 auto;
    padding: 0 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 900;
    letter-spacing: -1px;
    background: linear-gradient(135deg, #ff6b35 0%, #ffb62e 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-decoration: none;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    transition: transform 0.3s ease;
  }
  
  .logo:hover {
    transform: scale(1.05);
  }
  
  .nav {
    display: flex;
    gap: 2rem;
    align-items: center;
  }
  
  .nav-link {
    color: #f5f5f5;
    text-decoration: none;
    font-weight: 600;
    font-size: 1rem;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
    position: relative;
    padding: 0.5rem 0;
  }
  
  .nav-link::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: linear-gradient(90deg, #ff6b35, #ffb62e);
    transition: width 0.3s ease;
  }
  
  .nav-link:hover::after,
  .nav-link.active::after {
    width: 100%;
  }
  
  /* Hero Section */
  .hero {
    position: relative;
    padding: 6rem 2rem 4rem;
    max-width: 1400px;
    margin: 0 auto;
    z-index: 1;
  }
  
  .hero-title {
    font-family: 'Playfair Display', serif;
    font-size: 5rem;
    font-weight: 900;
    line-height: 1.1;
    letter-spacing: -2px;
    margin-bottom: 1.5rem;
    background: linear-gradient(135deg, #ffffff 0%, #f5f5f5 50%, #ffb62e 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    animation: fadeInUp 0.8s ease-out;
  }
  
  .hero-subtitle {
    font-size: 1.5rem;
    font-weight: 300;
    color: rgba(255, 255, 255, 0.8);
    max-width: 600px;
    margin-bottom: 2rem;
    line-height: 1.6;
    animation: fadeInUp 0.8s ease-out 0.2s both;
  }
  
  @keyframes fadeInUp {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  /* Search Section */
  .search-section {
    position: relative;
    padding: 3rem 2rem;
    max-width: 1400px;
    margin: 0 auto;
    z-index: 1;
  }
  
  .search-container {
    max-width: 800px;
    margin: 0 auto;
    animation: fadeInUp 0.8s ease-out 0.4s both;
  }
  
  .search-box {
    display: flex;
    gap: 1rem;
    background: rgba(45, 45, 45, 0.8);
    backdrop-filter: blur(10px);
    padding: 1rem;
    border-radius: 16px;
    border: 1px solid rgba(255, 255, 255, 0.1);
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  }
  
  /* Recipe Grid */
  .recipes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    gap: 2rem;
    padding: 3rem 2rem;
    max-width: 1400px;
    margin: 0 auto;
    position: relative;
    z-index: 1;
  }
  
  .recipe-card {
    background: rgba(45, 45, 45, 0.6) !important;
    backdrop-filter: blur(10px);
    border-radius: 20px !important;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid rgba(255, 255, 255, 0.1) !important;
    cursor: pointer;
    position: relative;
    animation: fadeInUp 0.6s ease-out both;
  }
  
  .recipe-card:hover {
    transform: translateY(-8px);
    box-shadow: 0 20px 60px rgba(255, 107, 53, 0.3);
    border-color: rgba(255, 107, 53, 0.5) !important;
  }
  
  .recipe-card-media {
    height: 240px !important;
    position: relative;
    overflow: hidden;
  }
  
  .recipe-card-media::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.7) 100%);
    transition: opacity 0.3s ease;
  }
  
  .recipe-card:hover .recipe-card-media::after {
    opacity: 0.5;
  }
  
  .recipe-card-content {
    padding: 1.5rem !important;
  }
  
  .recipe-title {
    font-family: 'Playfair Display', serif;
    font-size: 1.5rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #ffffff;
    line-height: 1.3;
  }
  
  .recipe-description {
    color: rgba(255, 255, 255, 0.7);
    font-size: 0.95rem;
    line-height: 1.5;
    margin-bottom: 1rem;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }
  
  .recipe-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.5rem;
    margin-top: 1rem;
  }
  
  /* Recipe Detail */
  .recipe-detail {
    max-width: 1200px;
    margin: 0 auto;
    padding: 3rem 2rem;
    position: relative;
    z-index: 1;
  }
  
  .detail-hero {
    position: relative;
    height: 500px;
    border-radius: 24px;
    overflow: hidden;
    margin-bottom: 3rem;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
  }
  
  .detail-hero-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
  
  .detail-hero-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    padding: 3rem;
    background: linear-gradient(to top, rgba(0, 0, 0, 0.95) 0%, transparent 100%);
  }
  
  .detail-title {
    font-family: 'Playfair Display', serif;
    font-size: 3.5rem;
    font-weight: 900;
    color: #ffffff;
    margin-bottom: 1rem;
    line-height: 1.1;
    letter-spacing: -1px;
  }
  
  .detail-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
  }
  
  .detail-section {
    background: rgba(45, 45, 45, 0.6);
    backdrop-filter: blur(10px);
    padding: 2rem;
    border-radius: 20px;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }
  
  .section-title {
    font-family: 'Playfair Display', serif;
    font-size: 2rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: #ffb62e;
  }
  
  .ingredient-item,
  .instruction-item {
    padding: 1rem;
    margin-bottom: 0.75rem;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    border-left: 3px solid #ff6b35;
    color: rgba(255, 255, 255, 0.9);
    line-height: 1.6;
    transition: all 0.3s ease;
  }
  
  .ingredient-item:hover,
  .instruction-item:hover {
    background: rgba(255, 255, 255, 0.08);
    transform: translateX(5px);
  }
  
  /* Favorites */
  .favorites-section {
    position: relative;
    padding: 3rem 2rem;
    max-width: 1400px;
    margin: 0 auto;
    z-index: 1;
  }
  
  .section-header {
    font-family: 'Playfair Display', serif;
    font-size: 3rem;
    font-weight: 900;
    margin-bottom: 2rem;
    background: linear-gradient(135deg, #ff6b35 0%, #ffb62e 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }
  
  .empty-state {
    text-align: center;
    padding: 5rem 2rem;
  }
  
  .empty-icon {
    font-size: 5rem !important;
    color: rgba(255, 255, 255, 0.2);
    margin-bottom: 1rem;
  }
  
  .empty-text {
    font-size: 1.5rem;
    color: rgba(255, 255, 255, 0.5);
    margin-bottom: 2rem;
  }
  
  /* Loading */
  .loading-container {
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 5rem;
  }
  
  /* Responsive */
  @media (max-width: 768px) {
    .hero-title {
      font-size: 3rem;
    }
    
    .detail-content {
      grid-template-columns: 1fr;
    }
    
    .detail-title {
      font-size: 2.5rem;
    }
    
    .recipes-grid {
      grid-template-columns: 1fr;
    }
    
    .nav {
      gap: 1rem;
    }
  }
  
  /* Custom MUI overrides */
  .MuiTextField-root {
    flex: 1;
  }
  
  .MuiTextField-root .MuiOutlinedInput-root {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 12px;
    color: #ffffff;
  }
  
  .MuiTextField-root .MuiOutlinedInput-notchedOutline {
    border-color: rgba(255, 255, 255, 0.2);
  }
  
  .MuiTextField-root .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline {
    border-color: rgba(255, 107, 53, 0.5);
  }
  
  .MuiTextField-root .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline {
    border-color: #ff6b35;
  }
  
  .MuiButton-root {
    border-radius: 12px !important;
    padding: 0.75rem 2rem !important;
    font-weight: 600 !important;
    letter-spacing: 0.5px !important;
    text-transform: none !important;
    background: linear-gradient(135deg, #ff6b35 0%, #ffb62e 100%) !important;
    color: #ffffff !important;
    box-shadow: 0 4px 15px rgba(255, 107, 53, 0.3) !important;
    transition: all 0.3s ease !important;
  }
  
  .MuiButton-root:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(255, 107, 53, 0.4) !important;
  }
  
  .MuiChip-root {
    background: rgba(255, 182, 46, 0.2) !important;
    color: #ffb62e !important;
    border: 1px solid rgba(255, 182, 46, 0.3) !important;
    font-weight: 500 !important;
  }
  
  .MuiIconButton-root {
    color: rgba(255, 255, 255, 0.7) !important;
    transition: all 0.3s ease !important;
  }
  
  .MuiIconButton-root:hover {
    color: #ff6b35 !important;
    transform: scale(1.1);
  }
  
  .favorite-active {
    color: #ff6b35 !important;
  }
`;

// Context for favorites
const FavoritesContext = createContext();

const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};

const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favoriteRecipes');
    return saved ? JSON.parse(saved) : [];
  });

  const addFavorite = (recipe) => {
    const newFavorites = [...favorites, recipe];
    setFavorites(newFavorites);
    localStorage.setItem('favoriteRecipes', JSON.stringify(newFavorites));
  };

  const removeFavorite = (recipeTitle) => {
    const newFavorites = favorites.filter(r => r.title !== recipeTitle);
    setFavorites(newFavorites);
    localStorage.setItem('favoriteRecipes', JSON.stringify(newFavorites));
  };

  const isFavorite = (recipeTitle) => {
    return favorites.some(r => r.title === recipeTitle);
  };

  return (
    <FavoritesContext.Provider value={{ favorites, addFavorite, removeFavorite, isFavorite }}>
      {children}
    </FavoritesContext.Provider>
  );
};

// Custom hook for fetching recipes with React Query and Axios
const useRecipes = (query) => {
  return useQuery({
    queryKey: ['recipes', query],
    queryFn: async () => {
      if (!query) return [];
      
      // Using API Ninjas Recipe API
      const response = await axios.get(
        `https://api.api-ninjas.com/v1/recipe?query=${query}`,
        {
          headers: {
            'X-Api-Key': 'YOUR_API_KEY_HERE' // User needs to add their API key
          }
        }
      );
      
      return response.data.map((recipe, index) => ({
        id: index,
        title: recipe.title,
        ingredients: recipe.ingredients.split('|'),
        servings: recipe.servings,
        instructions: recipe.instructions.split('.').filter(i => i.trim()),
        image: `https://source.unsplash.com/800x600/?${encodeURIComponent(recipe.title)},food`
      }));
    },
    enabled: !!query,
    staleTime: 5 * 60 * 1000
  });
};

// Components
const Header = () => {
  const navigate = useNavigate();
  
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">
          <Restaurant sx={{ fontSize: 32 }} />
          Culinary
        </Link>
        <nav className="nav">
          <Link to="/" className="nav-link">Начало</Link>
          <Link to="/search" className="nav-link">Търсене</Link>
          <Link to="/favorites" className="nav-link">Любими</Link>
        </nav>
      </div>
    </header>
  );
};

const RecipeCard = ({ recipe, onClick }) => {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const [snackbar, setSnackbar] = useState({ open: false, message: '' });
  const favorite = isFavorite(recipe.title);

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    if (favorite) {
      removeFavorite(recipe.title);
      setSnackbar({ open: true, message: 'Премахнато от любими' });
    } else {
      addFavorite(recipe);
      setSnackbar({ open: true, message: 'Добавено в любими!' });
    }
  };

  return (
    <>
      <Card className="recipe-card" onClick={onClick}>
        <CardMedia
          component="img"
          className="recipe-card-media"
          image={recipe.image}
          alt={recipe.title}
        />
        <CardContent className="recipe-card-content">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
            <h3 className="recipe-title">{recipe.title}</h3>
            <IconButton
              onClick={handleFavoriteClick}
              className={favorite ? 'favorite-active' : ''}
              size="small"
            >
              {favorite ? <Favorite /> : <FavoriteBorder />}
            </IconButton>
          </div>
          <div className="recipe-tags">
            <Chip label={`${recipe.servings} порции`} size="small" />
            <Chip label={`${recipe.ingredients.length} съставки`} size="small" />
          </div>
        </CardContent>
      </Card>
      
      <Snackbar
        open={snackbar.open}
        autoHideDuration={2000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" sx={{ backgroundColor: '#2d2d2d', color: '#fff' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

// Pages
const HomePage = () => {
  const navigate = useNavigate();

  return (
    <>
      <div className="hero">
        <h1 className="hero-title">
          Открийте<br />
          вашата следваща<br />
          любима рецепта
        </h1>
        <p className="hero-subtitle">
          Хиляди рецепти на едно място. Търсете, записвайте любими и гответе с удоволствие.
        </p>
        <Button
          variant="contained"
          size="large"
          startIcon={<Search />}
          onClick={() => navigate('/search')}
        >
          Започнете търсенето
        </Button>
      </div>
      
      <div className="search-section">
        <h2 className="section-header" style={{ textAlign: 'center', marginBottom: '3rem' }}>
          Популярни категории
        </h2>
        <div className="recipes-grid">
          {['Паста', 'Салата', 'Пилешко', 'Супа', 'Десерт', 'Вегетарианско'].map((category, index) => (
            <Card
              key={category}
              className="recipe-card"
              onClick={() => navigate(`/search?q=${category}`)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CardMedia
                component="img"
                className="recipe-card-media"
                image={`https://source.unsplash.com/800x600/?${category},food`}
                alt={category}
              />
              <CardContent className="recipe-card-content">
                <h3 className="recipe-title">{category}</h3>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
};

const SearchPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [submittedQuery, setSubmittedQuery] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const { data: recipes, isLoading, error } = useRecipes(submittedQuery);

  const handleSearch = (e) => {
    e.preventDefault();
    setSubmittedQuery(searchQuery);
  };

  return (
    <>
      <div className="search-section">
        <h2 className="section-header">Търсене на рецепти</h2>
        <div className="search-container">
          <form onSubmit={handleSearch} className="search-box">
            <TextField
              placeholder="Търсете рецепти..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              fullWidth
              InputProps={{
                style: { color: '#ffffff' }
              }}
            />
            <Button type="submit" variant="contained" startIcon={<Search />}>
              Търсене
            </Button>
          </form>
        </div>
      </div>

      {isLoading && (
        <div className="loading-container">
          <CircularProgress sx={{ color: '#ff6b35' }} size={60} />
        </div>
      )}

      {error && (
        <div className="empty-state">
          <p className="empty-text" style={{ color: '#ff6b35' }}>
            Грешка при зареждане. Моля, добавете API ключ в кода.
          </p>
        </div>
      )}

      {recipes && recipes.length === 0 && submittedQuery && !isLoading && (
        <div className="empty-state">
          <Restaurant className="empty-icon" />
          <p className="empty-text">Няма намерени рецепти</p>
        </div>
      )}

      {recipes && recipes.length > 0 && (
        <div className="recipes-grid">
          {recipes.map((recipe, index) => (
            <RecipeCard
              key={recipe.id}
              recipe={recipe}
              onClick={() => setSelectedRecipe(recipe)}
            />
          ))}
        </div>
      )}

      <Dialog
        open={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          style: {
            backgroundColor: 'rgba(45, 45, 45, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        {selectedRecipe && (
          <DialogContent sx={{ padding: 0 }}>
            <IconButton
              onClick={() => setSelectedRecipe(null)}
              sx={{
                position: 'absolute',
                right: 16,
                top: 16,
                zIndex: 10,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.7)' }
              }}
            >
              <Close />
            </IconButton>
            
            <div className="detail-hero">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="detail-hero-image"
              />
              <div className="detail-hero-overlay">
                <h1 className="detail-title">{selectedRecipe.title}</h1>
                <Chip label={`${selectedRecipe.servings} порции`} />
              </div>
            </div>
            
            <div style={{ padding: '2rem' }}>
              <div className="detail-content">
                <div className="detail-section">
                  <h2 className="section-title">Съставки</h2>
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <div key={index} className="ingredient-item">
                      {ingredient.trim()}
                    </div>
                  ))}
                </div>
                
                <div className="detail-section">
                  <h2 className="section-title">Инструкции</h2>
                  {selectedRecipe.instructions.map((instruction, index) => (
                    <div key={index} className="instruction-item">
                      <strong>Стъпка {index + 1}:</strong> {instruction.trim()}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};

const FavoritesPage = () => {
  const { favorites } = useFavorites();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const navigate = useNavigate();

  return (
    <>
      <div className="favorites-section">
        <h2 className="section-header">Моите любими рецепти</h2>
        
        {favorites.length === 0 ? (
          <div className="empty-state">
            <Favorite className="empty-icon" />
            <p className="empty-text">Все още нямате любими рецепти</p>
            <Button
              variant="contained"
              startIcon={<Search />}
              onClick={() => navigate('/search')}
            >
              Търсене на рецепти
            </Button>
          </div>
        ) : (
          <div className="recipes-grid">
            {favorites.map((recipe, index) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        )}
      </div>

      <Dialog
        open={!!selectedRecipe}
        onClose={() => setSelectedRecipe(null)}
        maxWidth="lg"
        fullWidth
        PaperProps={{
          style: {
            backgroundColor: 'rgba(45, 45, 45, 0.95)',
            backdropFilter: 'blur(20px)',
            borderRadius: '24px',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        {selectedRecipe && (
          <DialogContent sx={{ padding: 0 }}>
            <IconButton
              onClick={() => setSelectedRecipe(null)}
              sx={{
                position: 'absolute',
                right: 16,
                top: 16,
                zIndex: 10,
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                '&:hover': { backgroundColor: 'rgba(0, 0, 0, 0.7)' }
              }}
            >
              <Close />
            </IconButton>
            
            <div className="detail-hero">
              <img
                src={selectedRecipe.image}
                alt={selectedRecipe.title}
                className="detail-hero-image"
              />
              <div className="detail-hero-overlay">
                <h1 className="detail-title">{selectedRecipe.title}</h1>
                <Chip label={`${selectedRecipe.servings} порции`} />
              </div>
            </div>
            
            <div style={{ padding: '2rem' }}>
              <div className="detail-content">
                <div className="detail-section">
                  <h2 className="section-title">Съставки</h2>
                  {selectedRecipe.ingredients.map((ingredient, index) => (
                    <div key={index} className="ingredient-item">
                      {ingredient.trim()}
                    </div>
                  ))}
                </div>
                
                <div className="detail-section">
                  <h2 className="section-title">Инструкции</h2>
                  {selectedRecipe.instructions.map((instruction, index) => (
                    <div key={index} className="instruction-item">
                      <strong>Стъпка {index + 1}:</strong> {instruction.trim()}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
};

// Main App
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <FavoritesProvider>
        <BrowserRouter>
          <style>{styles}</style>
          <div className="app-container">
            <Header />
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/search" element={<SearchPage />} />
              <Route path="/favorites" element={<FavoritesPage />} />
            </Routes>
          </div>
        </BrowserRouter>
      </FavoritesProvider>
    </QueryClientProvider>
  );
}
