import clsx from "clsx";
import type { ReactNode } from "react";

type PriceProps = {
	children: ReactNode;
	noStock?: boolean;
};

export default function Price({ children, noStock = false }: PriceProps) {
	return (
		<div
			className={clsx(
				`flex items-center justify-center gap-1 py-1.5 px-3 bg-transparent rounded-3xl border-2  font-bold`,
				{
					"border-red-600 text-red-600": noStock === true,
				},
				{
					"border-indigo-600 text-indigo-600": noStock === false,
				},
			)}
		>
			{noStock ? <p>No Stock</p> : children}
		</div>
	);
}
