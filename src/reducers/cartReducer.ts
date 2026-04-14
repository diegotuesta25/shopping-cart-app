import type { CartItem, Product } from "../lib/definitions";

export type CartState = {
	items: CartItem[];
};

export const initialState: CartState = { items: [] };

export type Action =
	| { type: "ADD_ITEM"; payload: Product }
	| { type: "DECREMENT_ITEM"; payload: string }
	| { type: "REMOVE_ITEM"; payload: string }
	| { type: "CLEAR_CART" };

export default function cartReducer(state: CartState, action: Action) {
	switch (action.type) {
		case "ADD_ITEM": {
			const exists = state.items.find(i => i.product.id === action.payload.id);

			if (exists) {
				return {
					...state,
					items: state.items.map(i =>
						i.product.id === action.payload.id
							? { ...i, quantity: i.quantity + 1 }
							: i,
					),
				};
			}
			return {
				...state,
				items: [...state.items, { product: action.payload, quantity: 1 }],
			};
		}

		case "DECREMENT_ITEM": {
			if (
				state.items.find(i => i.product.id === action.payload).quantity === 1
			) {
				return {
					...state,
					items: state.items.filter(i => i.product.id !== action.payload),
				};
			}

			return {
				...state,
				items: state.items.map(i =>
					i.product.id === action.payload
						? { ...i, quantity: i.quantity - 1 }
						: i,
				),
			};
		}
		case "REMOVE_ITEM": {
			return {
				...state,

				items: state.items.filter(i => i.product.id !== action.payload),
			};
		}
		case "CLEAR_CART": {
			return {
				...state,
				quantity: 0,
				items: [],
				subTotal: 0,
			};
		}
		default:
			return state;
	}
}
