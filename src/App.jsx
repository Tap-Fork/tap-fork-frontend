import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryList from "./pages/CategoryList";
import MenuList from "./pages/MenuList";
import MenuDetail from "./pages/MenuDetail";
import Cart from "./pages/Cart";
import CurrentOrder from "./pages/CurrentOrder";
import Header from "./components/Header";
import Footer from "./components/Footer";
import OrderReadyNotifier from "./components/OrderReadyNotifier";

export default function App() {
  return (
      <BrowserRouter>
        <Header />
        <main className="app-main">
          <Routes>
            <Route path="/" element={<CategoryList />} />
            <Route path="/category/:categoryId" element={<MenuList />} />
            <Route path="/menu/:id" element={<MenuDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/order/:orderNumber" element={<CurrentOrder />} />
            {/* We should probably add 404 routing here */}
          </Routes>
        </main>
        <Footer />
        <OrderReadyNotifier />
      </BrowserRouter>
  );
}
