const numArray = initArray();

for(let i=0; i < numArray.length; i++) {
    if(i % 3 === 0 && i != 0) {
        if (i % 5 === 0) {
            console.log(i + ' Fizzbuzz');
        } else {
            console.log(i + ' Fizz');
        }
    } else if (i % 5 === 0 && i != 0) {
        if (i % 3 === 0) {
            console.log(i + ' Fizzbuzz');
        } else {
            console.log(i + ' Buzz');
        }
    } else {
        console.log(i);
    }
}

function initArray() {
    const array = new Array(101);
    for(let i = 0; i < array.length; i++) {
        array[i] = i;
    }
    return array;
}

