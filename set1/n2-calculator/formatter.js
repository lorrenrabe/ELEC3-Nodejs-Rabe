function formatResult(operation, numbers, result) {
    const symbols = {
        add: "+",
        subtract: "-",
        multiply: "*",
        divide: "/",
        average: "average"
    };

    if (operation === "average") {
        return `Average of ${numbers.join(", ")} = ${result}`;
    }

    return `${numbers.join(` ${symbols[operation]} `)} = ${result}`;
}

module.exports = formatResult;
