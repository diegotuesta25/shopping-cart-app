import type { CartItem, Product } from "../lib/definitions";

export type CartState = {
	items: CartItem[];
	quantity: number;
	subTotal: number;
};

export const initialState: CartState = { items: [], quantity: 0, subTotal: 0 };

export type Action =
	| { type: "ADD_ITEM"; payload: Product }
	| { type: "DECREMENT_ITEM"; payload: string }
	| { type: "REMOVE_ITEM"; payload: string }
	| { type: "CLEAR_CART" };

export default function cartReducer(state: CartState, action: Action) {
	switch (action.type) {
		case "ADD_ITEM":
			{
				const exists = state.items.find(
					i => i.product.id === action.payload.id,
				);

				if (exists) {
					return {
						...state,
						quantity: state.quantity + 1,
						items: state.items.map(i =>
							i.product.id === action.payload.id
								? { ...i, quantity: i.quantity + 1 }
								: i,
						),
						subTotal: state.subTotal + action.payload.price,
					};
				}
			}

			return {
				...state,
				quantity: state.quantity + 1,
				items: [...state.items, { product: action.payload, quantity: 1 }],
				subTotal: state.subTotal + action.payload.price,
			};
		case "DECREMENT_ITEM": {
			const productPrice = state.items.find(
				i => i.product.id === action.payload,
			).product.price;

			if (
				state.items.find(i => i.product.id === action.payload).quantity === 1
			) {
				return {
					...state,
					quantity: state.quantity - 1,
					items: state.items.filter(i => i.product.id !== action.payload),
					subTotal: state.subTotal - productPrice,
				};
			}

			return {
				...state,
				quantity: state.quantity - 1,
				items: state.items.map(i =>
					i.product.id === action.payload
						? { ...i, quantity: i.quantity - 1 }
						: i,
				),
				subTotal: state.subTotal - productPrice,
			};
		}
		case "REMOVE_ITEM": {
			const productPrice = state.items.find(
				i => i.product.id === action.payload,
			).product.price;

			const productQuantity = state.items.find(
				i => i.product.id === action.payload,
			).quantity;

			return {
				...state,
				quantity:
					state.quantity -
					state.items.filter(i => i.product.id === action.payload)[0].quantity,
				items: state.items.filter(i => i.product.id !== action.payload),
				subTotal: state.subTotal - productPrice * productQuantity,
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
