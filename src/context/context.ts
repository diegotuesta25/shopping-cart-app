import { createContext, useContext } from "react";
import type { Action, CartState } from "../reducers/cartReducer";

type CardContextType = {
	state: CartState;
	dispatch: React.Dispatch<Action>;
};

export const CartContext = createContext<CardContextType | undefined>(
	undefined,
);

export function useCartContext() {
	const cart = useContext(CartContext);

	if (cart === undefined)
		throw new Error("useCartContext must be used with CartContext");

	return cart;
}
