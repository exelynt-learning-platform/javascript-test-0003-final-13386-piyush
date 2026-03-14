let rows = 6;

for (let i = 1; i <= rows; i++) {
    for (let j = 1; j <= i; j++) {

        if ((i + j) % 2 === 0) {
            process.stdout.write("0 ");
        } else {
            process.stdout.write("1 ");
        }

    }
    console.log(); 
}