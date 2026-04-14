import { ChevronLeft, ShoppingCartIcon, Trash2Icon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useCartContext } from "../context/context";
import CardInCart from "../components/card-in-cart";
import Summary from "../components/summary";

export default function ShoppingCart() {
	const navigate = useNavigate();

	const { state, dispatch } = useCartContext();
	const quantity = state.items.reduce((sum, i) => sum + i.quantity, 0);

	return (
		<div className="p-5 flex flex-col gap-15">
			<div className="relative flex flex-row justify-center items-center border-b-2 pb-5">
				<button
					onClick={() => navigate("/")}
					className="absolute flex items-center left-0 cursor-pointer hover:text-gray-200"
				>
					<ChevronLeft />
					<p className="hidden md:block">Continue Shopping</p>
				</button>

				<h1 className="text-3xl text-white font-bold">Shopping Cart App</h1>
				<div className="absolute right-0 flex items-center justify-center">
					<button
						className="relative hover:text-gray-200 cursor-pointer"
						onClick={() => navigate("/cart")}
					>
						<ShoppingCartIcon size={30} className="text-gray-400 " />
						<div className="absolute bg-gray-300 text-black -right-2 -top-2 rounded-full w-5 h-5 text-center text-sm items-center justify-center flex">
							<p>{quantity}</p>
						</div>
					</button>
				</div>
			</div>
			<div className="grid grid-cols-1 md:grid-cols-5 gap-10">
				<div className="flex flex-col gap-5 col-span-3 ">
					<div className="flex justify-between items-center">
						<h1 className="text-2xl font-bold text-white text-start">
							Cart{" "}
							<span className="text-lg font-light text-gray-400">
								({quantity} products)
							</span>
						</h1>
						<button
							className="flex gap-2 cursor-pointer text-red-400 hover:text-red-600"
							onClick={() => dispatch({ type: "CLEAR_CART" })}
						>
							<Trash2Icon />
							Delete All
						</button>
					</div>

					<div className="flex flex-col gap-5">
						{state.items.map(i => (
							<CardInCart key={i.product.id} cartItem={i} />
						))}
					</div>
				</div>
				<div className="flex flex-col col-span-2 gap-5">
					<h1 className="text-2xl font-bold text-white text-start">Summary</h1>
					<Summary />
					<button className="w-full bg-gray-100 py-3 rounded-3xl text-black font-bold cursor-pointer">
						CHECKOUT
					</button>
				</div>
			</div>
		</div>
	);
}
