import { add } from "./add.js";

export const addThree = (a: number, b: number, c: number) => add(add(a, b), c);
