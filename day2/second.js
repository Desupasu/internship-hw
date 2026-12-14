function constructObjectFromString(stringArg) {
    if (typeof stringArg !== "string") {
        throw new TypeError("Argument must be a string")
    }
    return stringArg.split('.').reverse().reduce((acc, red) => {
        return { [red]: acc }
    }, {})
}

console.log(constructObjectFromString("one.two.free.four.five"))