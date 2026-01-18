// function

// const { StrictMode } = require("react");

// function addNmbers(num1, num2) {
//     return num1 + num2;
//     console.log(addNmbers)
// }
// addNmbers(5, 10);

// function greetUser(name) {
//     function getGreetingMessage() {
//         return "Hello, " + name + "!";
//     }
//     console.log(getGreetingMessage());
// }
// greetUser("Alice");
// //Arrow function
// const multiplyNumbers = (a,b) => {
//     return a*b;
// };
// console.log(multiplyNumbers(4,5));

// const person = {
//     firstName: "Aisha",
//     lastName: "ibrahim",
//     school: "aptech",
// }
// person.adress = "lagos";
// person.email="humaira@208.com";
// person.phoneNumber="08012345678";
// console.log(person);

// console.log(person.firstName);
// console.log(person.school);

// const student = new Object();
// student.name = "ali";
// student.age = 22;
// student.course = "computer science";
// console.log(student);

//  const pupil = new Object({
//     name: "sara",
//     age: 21,
//     course: "engineering",
//  });
//  console.log(pupil);
//     // Constructor function

//  function person (first,last,age,eye) {
//     this.firstName = first;
//     this.lastName = last;
//     this.age = age;
//     this.eyeColor = eye;
//  }
//  dad = new person("john", 45, "new york", "blue");
//  mum = new person("jane", 42, "los angeles", "green");
//  console.log(dad);
//  console.log(mum);
//   dad = delete dad.lastName;
//  console.log(dad);

//   mySchool = {
//     name: "aptech",
//     location: "lagos",
//     courses: "computer science",
//     esterblished: 2000,
    
//     branch : {
//         name: "aptech ikeja",
//         location: "ikeja",
//         courses: "software engineering",
//         esterblished: 2005,
//     }
//   }
//     console.log(mySchool);
//     console.log(mySchool.branch.name);
//    let child= {
//     fullName: "ali",
    
//     school: "aptech",
//     yearofBirth: 2000,
//     calculateAge: function() {
//          return (2026 - this.yearofBirth);
//     }
//    }
//    console.log(
//     child.fullName +
//     " is attending "+
//     child.school +
//     " and is " +
//     child.calculateAge() +
//     " years old "
//    );
//    myVar= "hello world"
//    function myFunction(){
//     let functionVar= "hi everyone"
//     console.log(myVar);
//     console.log(functionVar);
   
        
    


// Object with function
/*const car ={
    make:Toyota

    year:2020,
    drive(){
        console.log("the car is moving")      
}
}
car.drive(); 
hello();
function hello(){
    console.log ("hello, world")
}
    
    var myVar = 10;
    console.log(myVar);

    let letVar = 20;
    console.log(letVar);

  date = new Date();

  console.log(date);

  let myDate = new Date ("2023-12-25");
  console.log("my Date: " + myDate);
  console.log(myDate.getFullYear());
  console.log(myDate.getMonth());
  console.log(myDate.getDate());
  console.log(myDate.getDay());
  console.log(myDate.getHours());
  console.log(myDate.getMinutes());
  console.log(myDate.getSeconds());*/
 

  function multiply (a,b){
    c = a * b;
    console.log(c);
    return c;
  }
    

console.log("multiply (5,'4');");
multiply(5,"4");
console.log(" ");

console.log("multiply (5,4);");
multiply(5,4)
console.log(" ")

console.log("multiply('5','4');");
multiply("5","4");
console.log(" ")

console.log("multiply('five','four');");
multiply("five","four");
console.log(" ")

console.log("multiply('boy',4 )");
multiply("boy",4);
console.log(" ")

hello1();
hello1 = function () {
    console.log("Hello1");
}