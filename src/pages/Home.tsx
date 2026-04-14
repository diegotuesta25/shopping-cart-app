import { ShoppingCartIcon } from "lucide-react";
import { PRODUCTS } from "../lib/definitions";
import Card from "../components/card";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/context";

export default function Home() {
	const navigate = useNavigate();

	const { state } = useCartContext();

	const quantity = state.items.reduce((sum, i) => sum + i.quantity, 0);

	return (
		<div className="p-5 flex flex-col gap-15">
			<div className="relative flex flex-row justify-center items-center border-b-2 pb-5">
				<h1 className="text-3xl text-white font-bold">Shopping Cart App</h1>
				<div className="absolute right-0 flex items-center justify-center">
					<button
						className="relative hover:text-gray-100 cursor-pointer"
						onClick={() => navigate("/cart")}
					>
						<ShoppingCartIcon size={30} className="text-gray-400 " />
						<div className="absolute bg-gray-300 text-black -right-2 -top-2 rounded-full w-5 h-5 text-center text-sm items-center justify-center flex">
							<p>{quantity}</p>
						</div>
					</button>
				</div>
			</div>
			<h1 className="text-2xl font-bold text-white text-start">Products</h1>
			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
				{PRODUCTS.map(p => (
					<Card key={p.id} product={p} />
				))}
			</div>
		</div>
	);
}
