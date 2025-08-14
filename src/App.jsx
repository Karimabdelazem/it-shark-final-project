import './App.css';
import { Route, Routes } from 'react-router-dom';
import Navbar from '../component/navbar';
import Login from '../Pages/Login';
import Register from '../Pages/Register';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import Footer from '../component/Footer';
import 'mdb-react-ui-kit/dist/css/mdb.min.css';
import "@fortawesome/fontawesome-free/css/all.min.css";
import HomePage from '../component/main-page';
import ShopePage from '../Pages/Shope';
import AboutUsPage from '../Pages/AboutUs';
import CartPage from '../Pages/CartPage';
import { CartProvider } from '../context/CartContext';
import ProductDetails from '../Pages/ProductDetails';
import ContactUs from '../Pages/ContactUs';
import Profile from '../Pages/Profile';

function App() {
  return (
    <CartProvider>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopePage />} /> 
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/about" element={<AboutUsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/Profile" element={<Profile />} />
        {/* يمكنك إضافة المزيد من المسارات هنا */}
      </Routes>
      <Footer />
    </CartProvider>
  );
}

export default App;
