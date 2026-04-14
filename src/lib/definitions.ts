export type Product = {
	id: string;
	name: string;
	price: number;
	stock: number;
	image: string;
};

export type CartItem = {
	product: Product;
	quantity: number;
};

export const PROMOS = {
	SAVE10: {
		code: "SAVE10",
		discount: 0.1,
		type: "percent",
	},
	PROMO20: {
		code: "PROMO20",
		discount: 0.2,
		type: "percent",
	},
} as const;

export type PromoCodes = keyof typeof PROMOS;

export const PRODUCTS: Product[] = [
	{
		id: "1",
		name: "Mechanical Keyboard",
		price: 129.99,
		stock: 5,
		image: "/keyboard.png",
	},
	{
		id: "2",
		name: "Wireless Mouse",
		price: 49.99,
		stock: 3,
		image: "/mouse.webp",
	},
	{
		id: "3",
		name: "Monitor 4K",
		price: 399.99,
		stock: 2,
		image: "/monitor.jpeg",
	},
	{ id: "4", name: "USB-C Hub", price: 39.99, stock: 8, image: "/usb-c.webp" },
	{ id: "5", name: "Webcam HD", price: 89.99, stock: 1, image: "/webcam.jpg" },
	{
		id: "6",
		name: "Headphones",
		price: 39.99,
		stock: 7,
		image: "/headphones.jpg",
	},
];
