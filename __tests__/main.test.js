const { sumArray, countWords, findMax, isDivisible } = require("../JS/main");

describe("make sure the functions work correctly", () => {
    
    it("sumArray should sum all the elements of the array", () => {
        expect(sumArray([1,6,4,9])).toBe(20);
        expect(sumArray([-4,-9,-6,-1])).toBe(-20);
        expect(sumArray([])).toBe(0);
        expect(sumArray([8,10,0])).toBe(18);
    })

    it("count the total number of words in a text string", () => {
        expect(countWords("Hola me llamo Luis")).toBe(4);
        expect(countWords(" Hola me llamo Luis ")).toBe(4);
        expect(countWords("")).toBe(0);
        expect(countWords("Hola  me  llamo  Luis")).toBe(4);
    })

    it("returns the maximun value in the array", () => {
        expect(findMax([10, 49, 47, 109, 78, 11])).toBe(109);
        expect(findMax([-10, -49, -47, -109, -78, -11])).toBe(-10);
        expect(findMax([])).toBe(0);
        expect(findMax([9,9,9,9])).toBe(9);
    })

    it("this function should divide the first number by the second number", () => {
        expect(isDivisible(10, 2)).toBe(true);
        expect(isDivisible(9, 2)).toBe(false);
        expect(isDivisible(10, 0)).toBe("No se puede dividir entre cero");
        expect(isDivisible(-10,-2)).toBe(true);
    })
})