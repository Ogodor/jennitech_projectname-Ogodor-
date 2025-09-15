function multiplicationTable(number) {
    console.log("Multiplication Table for " + number);
    for(let i = 1; i <= 12; i++) {
        console.log(`${number} x ${i} = ${number * i}`);
    }
}

// Example: Multiplication table for 7
multiplicationTable(7);
