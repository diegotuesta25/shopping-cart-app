import { PROMOS, type PromoCodes } from "./definitions";

export function isValidPromo(code: string): code is PromoCodes {
	return code in PROMOS;
}

export function getPromo(code: PromoCodes) {
	return PROMOS[code];
}
