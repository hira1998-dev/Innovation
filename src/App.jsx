import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import Home from "./pages/Home";
import Products from "./pages/Products";
import Product from "./pages/product";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import { CartProvider } from "./contexts/CartContext.jsx";

export default function App() {
	return (
		<BrowserRouter>
			<CartProvider>
				<Layout>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/products" element={<Products />} />
						<Route path="/products/:id" element={<Product />} />
						<Route path="/cart" element={<Cart />} />
						<Route path="/checkout" element={<Checkout />} />
					</Routes>
				</Layout>
			</CartProvider>
		</BrowserRouter>
	);
}

