import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";
import type { CartItem } from "../lib/definitions";
import Price from "./price";
import { useCartContext } from "../context/context";
import clsx from "clsx";

type CardInCartProps = {
	cartItem: CartItem;
};

export default function CardInCart({ cartItem }: CardInCartProps) {
	const { state, dispatch } = useCartContext();

	return (
		<div className="flex items-center h-24">
			<div className="aspect-square bg-white rounded-2xl p-2 w-24 shrink-0">
				<img
					src={cartItem.product.image}
					alt={cartItem.product.name}
					className="w-full h-full object-contain"
				/>
			</div>
			<div className="flex flex-col flex-1 gap-2 bg-gray-200 rounded-2xl h-full justify-center px-4">
				<p className="flex text-gray-900 font-semibold text-start">
					{cartItem.product.name}
				</p>
				<div className="flex justify-between items-center">
					<Price>
						<p className="text-sm">${cartItem.product.price}</p>
					</Price>
					<div className="flex gap-2">
						<div className="flex flex-col gap-1">
							<div className="flex items-center gap-3">
								<button
									onClick={() =>
										dispatch({
											type: "DECREMENT_ITEM",
											payload: cartItem.product.id,
										})
									}
									className="cursor-pointer flex bg-gray-300 rounded-full w-8 h-8 justify-center items-center text-gray-800"
								>
									<MinusIcon size={20} />
								</button>
								<p className="text-black w-3">{cartItem.quantity}</p>
								<button
									disabled={cartItem.quantity >= cartItem.product.stock}
									onClick={() =>
										dispatch({ type: "ADD_ITEM", payload: cartItem.product })
									}
									className="cursor-pointer disabled:cursor-not-allowed flex bg-gray-300 rounded-full w-8 h-8 justify-center items-center text-gray-800"
								>
									<PlusIcon size={20} />
								</button>
							</div>
							<p
								className={clsx(
									"text-xs",
									{
										"text-black": cartItem.quantity < cartItem.product.stock,
									},
									{
										"text-red-500": cartItem.quantity >= cartItem.product.stock,
									},
								)}
							>
								Max. {cartItem.product.stock} units
							</p>
						</div>

						<button
							onClick={() =>
								dispatch({ type: "REMOVE_ITEM", payload: cartItem.product.id })
							}
							className="flex bg-gray-300 rounded-full w-8 h-8 justify-center items-center text-gray-800 cursor-pointer hover:bg-red-400 transition"
						>
							<Trash2Icon size={20} />
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
