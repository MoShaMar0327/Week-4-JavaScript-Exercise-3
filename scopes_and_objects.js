// TODO: Create a global variable called globalCount
let globalCount = 25
console.log(`Global Variable : ${globalCount}`)

// TODO: Create a function that demonstrates local scope
function localCount(){
  let localValue = 37
  return localValue
}
console.log(`Local Variable: ${localCount()}`)

// TODO: Create a function that tries to modify both variables
function outerCount(){
  globalCount = 47
  let innerCount = 86
  return [`New Global Variable: ${globalCount}, New Local Variable: ${innerCount}`]
}
console.log(outerCount())

// TODO: Create a Student constructor function
function Student(firstName, lastName, age, gender){
  this.firstName = firstName;
  this.lastName = lastName;
  this.age = age;
  this.gender = gender;
}


// TODO: Create several student instances
const student1 = new Student("Mogamat Shareef", "Martin", 23, "Male")
const student2 = new Student("Keyat", "De Silva", 24, "Male")
const student3 = new Student("Shinique", "Charles", 21, "Female")
const student4 = new Student("Bilqees", "Moos", 22, "Female")

console.log(student1, student2, student3, student4)

// TODO: Create an object literal with nested properties
const userProfile = {
  username: "john_doe",
  age: 30,
  contact: {
    email: "johndoe10111@gmail.com",
    phone: {
      home: "123-456-7890",
      mobile: "987-654-3210"
    }
  }
}
console.log(`${userProfile.username} (${userProfile.age}) - ${userProfile.contact.phone.mobile}`)