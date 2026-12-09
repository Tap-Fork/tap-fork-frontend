import { BrowserRouter, Routes, Route } from "react-router-dom";
import CategoryList from "./pages/CategoryList";
import MenuList from "./pages/MenuList";
import MenuDetail from "./pages/MenuDetail";
import Cart from "./pages/Cart";
import SelectTable from "./pages/SelectTable";
import CurrentOrder from "./pages/CurrentOrder";
import Header from "./components/Header";
import Footer from "./components/Footer";
import OrderReadyNotifier from "./components/OrderReadyNotifier";
import RequireTable from "./components/RequireTable";

export default function App() {
  return (
      <BrowserRouter>
        <Header />
        <main className="app-main">
          <Routes>
            {/* A table's link (later its QR code) points here, e.g. /table/13 */}
            <Route path="/table/:tableNumber" element={<SelectTable />} />
            <Route path="/" element={<RequireTable><CategoryList /></RequireTable>} />
            <Route path="/category/:categoryId" element={<RequireTable><MenuList /></RequireTable>} />
            <Route path="/menu/:id" element={<RequireTable><MenuDetail /></RequireTable>} />
            <Route path="/cart" element={<RequireTable><Cart /></RequireTable>} />>
            <Route path="/order/:orderNumber" element={<CurrentOrder />} />
            {/* We should probably add 404 routing here */}
          </Routes>
        </main>
        <Footer />
        <OrderReadyNotifier />
      </BrowserRouter>
  );
}
