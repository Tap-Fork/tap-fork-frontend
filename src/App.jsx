import { BrowserRouter, Routes, Route } from "react-router-dom";
import MenuList from "./pages/MenuList";
import MenuDetail from "./pages/MenuDetail";
import Cart from "./pages/Cart";

export default function App() {
  return (
      <BrowserRouter>
        {/* Global header can be put here */}
        <Routes>
          <Route path="/" element={<MenuList />} />
          <Route path="/menu/:id" element={<MenuDetail />} />
          <Route path="/cart" element={<Cart />} />
          {/* We should probably add 404 routing here */}
        </Routes>
      </BrowserRouter>
  );
}