const func = (...args) => {
    function isArgumentsValidOrThrow(args) {
        if (args.some(value => typeof value !== "number" || Number.isNaN(value))) {
            throw new TypeError("All arguments must be numbers")
        }
        return true;
    }
    isArgumentsValidOrThrow(args)

    const sumCalculationFunc = (args) => args.reduce((acc, red) => acc + red, 0);
    let sum = sumCalculationFunc(args);

    function curried(...restArgs) {
        isArgumentsValidOrThrow(restArgs)
        sum += sumCalculationFunc(restArgs);
        return curried
    }
    curried[Symbol.toPrimitive] = () => sum
    return curried
}
let value = func(5)(4)(1)
console.log(0 + value) // 10 при мат. операциях
console.log("%s", value) // 10 при выводе в виде строки


