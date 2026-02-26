function calculateAge(birthYear) {
    let currentYear = new Date().getFullYear();
    let age = currentYear - birthYear;
    return age;
}

function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function checkAgePrime() {
    let birthYear = document.getElementById("birthYear").value;
    
    if (!birthYear || birthYear > new Date().getFullYear()) {
        alert("Please enter a valid birth year.");
        return;
    }

    let age = calculateAge(birthYear);
    let isAgePrime = isPrime(age);

    if (isAgePrime) {
        alert('Your age is: ' + age + '. ' + age + ' is a prime number.');
    } else {
        alert('Your age is: ' + age + '. ' + age + ' is not a prime number.');
    }
}

function handleFormSubmit() {
    checkAgePrime();
}

let button = document.getElementById("submitButton");
button.addEventListener("click", handleFormSubmit);