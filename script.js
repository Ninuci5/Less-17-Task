// 1. For loop from 0 to 10
for (let i = 0; i <= 10; i++) {
    console.log('for loop i =', i);
}

// 2. While loop from 0 to 15
let i = 0;
while (i <= 15) {
    console.log('while loop i =', i);
    i++;
}

// 3. Do while loop from 0 to 20
i = 0;
do {
    console.log('do while loop i =', i);
    i++;
} while (i <= 20);

// 4. Even numbers from array with for loop
const numbers = [45, 56, 78, 89, 101, 234, 333, 457];
for (let j = 0; j < numbers.length; j++) {
    if (numbers[j] % 2 === 0) {
        console.log('even number =', numbers[j]);
    }
}

// 5. Switch on current day
const currentDay = new Date().getDay();
switch (currentDay) {
    case 0:
        console.log('კვირა');
        break;
    case 1:
        console.log('ორშაბათი');
        break;
    case 2:
        console.log('სამშაბათი');
        break;
    case 3:
        console.log('ოთხშაბათი');
        break;
    case 4:
        console.log('ხუთშაბათი');
        break;
    case 5:
        console.log('პარასკევი');
        break;
    case 6:
        console.log('შაბათი');
        break;
    default:
        console.log('უცნობი დღე');
}

// 6. Filter characters from data.js equivalent array
const characters = [
    { name: 'Harry Potter', yearOfBirth: 1980, hogwartsStudent: true },
    { name: 'Hermione Granger', yearOfBirth: 1979, hogwartsStudent: true },
    { name: 'Ron Weasley', yearOfBirth: 1980, hogwartsStudent: true },
    { name: 'Draco Malfoy', yearOfBirth: 1980, hogwartsStudent: true },
    { name: 'Albus Dumbledore', yearOfBirth: 1881, hogwartsStudent: false },
    { name: 'Severus Snape', yearOfBirth: 1960, hogwartsStudent: false },
    { name: 'Luna Lovegood', yearOfBirth: 1981, hogwartsStudent: true }
];

for (let k = 0; k < characters.length; k++) {
    const character = characters[k];
    if (character.yearOfBirth >= 1980 && character.hogwartsStudent) {
        console.log('student born >= 1980:', character.name);
    }
}
