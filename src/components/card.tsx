import { ShoppingBasketIcon } from "lucide-react";
import type { Product } from "../lib/definitions";
import Price from "./price";
import { useCartContext } from "../context/context";

type CardProps = {
	product: Product;
};

export default function Card({ product }: CardProps) {
	const { state, dispatch } = useCartContext();

	const cartItem = state.items.find(i => i.product.id === product.id);

	const noStock = cartItem ? cartItem.quantity >= product.stock : false;

	return (
		<div className="flex flex-col bg-white justify-between rounded-2xl">
			<div className="flex items-center h-40 p-4">
				<img
					src={product.image}
					alt={product.name}
					className="w-full h-full object-contain"
				/>
			</div>
			<div className="flex flex-col bg-gray-200 px-3 py-5 rounded-b-2xl gap-3">
				<p className="text-black font-semibold">{product.name}</p>
				<button
					onClick={() => dispatch({ type: "ADD_ITEM", payload: product })}
					disabled={noStock}
					className="cursor-pointer disabled:cursor-not-allowed"
				>
					<Price noStock={noStock}>
						<ShoppingBasketIcon className="text-indigo-600" />${product.price}
					</Price>
				</button>
			</div>
		</div>
	);
}
