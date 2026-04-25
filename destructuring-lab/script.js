// Step 2: Array Destructuring

const colors = ["red", "green", "blue", "yellow"];

const [first, second, , fourth] = colors;

console.log(first);  // red
console.log(second); // green
console.log(fourth); // yellow

// Step 3: Object Destructuring

const student = {
  name: "Luigi",
  age: 20,
  course: "BSIT"
};

const { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);

// Step 4: Advanced Destructuring

const user = {
  id: 1,
  profile: {
    username: "luigi123",
    email: "luigi@email.com"
  }
};

// nested destructuring
const { profile: { username, email } } = user;

console.log(username);
console.log(email);

// default value
const { phone = "No phone number" } = user;
console.log(phone);

// renaming variable
const { id: userId } = user;
console.log(userId);

// Step 5: Function Destructuring

function displayUser({ name, age }) {
  console.log(`Name: ${name}`);
  console.log(`Age: ${age}`);
}

const person = {
  name: "Ana",
  age: 22
};

displayUser(person);

