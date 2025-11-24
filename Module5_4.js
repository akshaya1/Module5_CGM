let count = 1;

while (count <= 5) {
    let randomNum = Math.floor(Math.random() * 100) + 1;
    console.log("Random Number " + count + ": " + randomNum);
    count++;
}
