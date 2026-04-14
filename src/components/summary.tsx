import { useState } from "react";
import { useCartContext } from "../context/context";
import { getPromo, isValidPromo } from "../lib/utils";

export default function Summary() {
	const { state } = useCartContext();
	const [promoCode, setPromoCode] = useState("");
	const [discount, setDiscount] = useState(0);
	const [isValid, setIsValid] = useState(true);

	const quantity = state.items.reduce((sum, i) => sum + i.quantity, 0);
	const subTotal = state.items.reduce(
		(sum, i) => sum + i.product.price * i.quantity,
		0,
	);

	const handlePromoCode = () => {
		if (isValidPromo(promoCode)) {
			setDiscount(getPromo(promoCode).discount);
			setIsValid(true);
		} else {
			setDiscount(0);
			setIsValid(false);
		}
	};

	return (
		<div className="flex flex-col border border-gray-500 rounded-2xl">
			<div className="flex flex-col p-5">
				<div className="flex flex-col gap-2">
					<div className="flex justify-between">
						<p className="text-gray-400">Total items</p>
						<p className="font-semibold text-white">{quantity} Items</p>
					</div>
					<div className="flex justify-between">
						<p className="text-gray-400">Sub total</p>
						<p className="font-semibold text-white">${subTotal.toFixed(2)}</p>
					</div>
					<div className="border-b border-dashed bg-gray-300" />
					<div className="flex justify-between">
						<p className="text-gray-400">Taxes</p>
						<p className="font-semibold text-red-400">
							+${(subTotal * 0.18).toFixed(2)}
						</p>
					</div>
					<div className="flex justify-between">
						<p className="text-gray-400">Discount</p>
						<p className="font-semibold text-green-400">
							-${(subTotal * discount).toFixed(2)}
						</p>
					</div>
					<div className="border-b border-dashed bg-gray-300" />
					<div className="flex justify-between items-center">
						<p className="text-gray-400 font-semibold">Final payment</p>
						<p className="font-semibold text-white text-lg">
							${(subTotal + subTotal * 0.18 - subTotal * discount).toFixed(2)}
						</p>
					</div>
				</div>
			</div>
			<div className="border-b" />
			<div className="p-5">
				<div className="flex flex-col gap-2">
					<div className="flex h-12 rounded-3xl bg-gray-200 p-2 items-center">
						<input
							type="text"
							className="outline-none w-full px-4 text-black placeholder:text-gray-500"
							placeholder="Enter promo code"
							value={promoCode}
							onChange={e => setPromoCode(e.target.value)}
						/>
						<button
							onClick={handlePromoCode}
							className="bg-gray-900 py-2 px-4 rounded-3xl cursor-pointer"
						>
							APPLY
						</button>
					</div>
					{!isValid && (
						<p className="text-red-500 text-sm">Promo code invalid!</p>
					)}
				</div>
			</div>
		</div>
	);
}
