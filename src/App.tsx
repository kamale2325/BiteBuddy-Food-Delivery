import { BrowserRouter as Router } from 'react-router-dom';
import { UserProvider } from './context/UserContext';
import { RestaurantProvider } from './context/RestaurantContext';
import { CartProvider } from './context/CartContext';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <Router>
      <UserProvider>
        <RestaurantProvider>
          <CartProvider>
            <AppRoutes />
          </CartProvider>
        </RestaurantProvider>
      </UserProvider>
    </Router>
  );
}

export default App;
