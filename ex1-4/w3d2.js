//ex 1
function displayNumbersDivisible() {
    let sum = 0;

    for (let number = 0; number <= 500; number++) {
        if (number % 23 === 0) {
            console.log(number);
            sum += number;
        }
    }

    console.log("Sum:", sum);
}

displayNumbersDivisible(); 

//ex 2
const stock = {
    banana: 6,
    apple: 0,
    pear: 12,
    orange: 32,
    blueberry: 1
};

const prices = {
    banana: 4,
    apple: 2,
    pear: 1,
    orange: 1.5,
    blueberry: 10
};

const shoppingList = ["banana", "orange", "apple"];

function myBill() {
    let total = 0;

    for (const item of shoppingList) {
        if (item in stock && stock[item] > 0 && item in prices) {
            total += prices[item];
            stock[item] -= 1; 
        }
    }

    return total;
}

console.log("Total:", myBill()); 
console.log(stock); 

//ex 3
function changeEnough(itemPrice, amountOfChange) {
    const [quarters, dimes, nickels, pennies] = amountOfChange;

    const totalCents =
        quarters * 25 +
        dimes * 10 +
        nickels * 5 +
        pennies;

    const priceCents = Math.round(itemPrice * 100);

    return totalCents >= priceCents;
}

console.log(changeEnough(4.25, [25, 20, 5, 0])); 
console.log(changeEnough(14.11, [2, 100, 0, 0])); 
console.log(changeEnough(0.75, [0, 0, 20, 5]));    

//ex 4
function hotelCost(nights) {
    return nights * 140;
}

function planeRideCost(destination) {
    const city = destination.trim().toLowerCase();

    if (city === "london") {
        return 183;
    }

    if (city === "paris") {
        return 220;
    }

    return 300;
}

function rentalCarCost(days) {
    let total = days * 40;

    if (days > 10) {
        total *= 0.95; 
    }

    return total;
}

function totalVacationCost(nights, destination, days) {
    const hotel = hotelCost(nights);
    const plane = planeRideCost(destination);
    const car = rentalCarCost(days);

    const total = hotel + plane + car;

    console.log(`Voiture : $${car.toFixed(2)}`);
    console.log(`Hôtel : $${hotel.toFixed(2)}`);
    console.log(`Avion : $${plane.toFixed(2)}`);
    console.log(`Total : $${total.toFixed(2)}`);

    return total;
}

totalVacationCost(5, "Paris", 12);




