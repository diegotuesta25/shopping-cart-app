import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ShoppingCart from "./pages/ShoppingCart";
import { CartContext } from "./context/context";
import { useReducer } from "react";
import cartReducer, { initialState } from "./reducers/cartReducer";

function App() {
	const [state, dispatch] = useReducer(cartReducer, initialState);

	return (
		<CartContext.Provider value={{ state, dispatch }}>
			<Routes>
				<Route path="/" element={<Home />} />
				<Route path="/cart" element={<ShoppingCart />} />
			</Routes>
		</CartContext.Provider>
	);
}

export default App;
