


// basic function

// function userDataPrint() {

//     let userInput = prompt('Enter your Name','type Name');
//     let h2 = document.createElement('h2');

//     h2.innerText = userInput;
//     textScreen.appendChild(h2);
//     console.log(textScreen.appendChild(h2));
// }

// userDataPrint(); // function call

// advanced function / half anonymous

// let myWork = () => {
//     let userInput = prompt('Enter your Name', 'type Name');
//     let h2 = document.createElement('h2');

//     h2.innerText = userInput;
//     textScreen.appendChild(h2);
//     console.log(textScreen.appendChild(h2));

// }

// anonymous function = no name function / ES6 advanced Javascript

//This is my practice of prompt

// alert('You are entering in our Website')
// let for_prompt = prompt('Are you sure you want to access in our Website','Yes I want')
// let accessing_html_element = document.querySelector('.text-screen')
// let element_creation = document.createElement('h2')
// element_creation.innerText=(for_prompt)
// accessing_html_element.appendChild(element_creation)
// console.log(element_creation)


//Basic function

//In basic function if u want to call fucntion just add attribute in html and write the function name that you made

//fuction is keyword just like variables and function has also value you just need anyname you want and put bracket () this is the name of your function in the given example the curly bracket is th border or function if you type anything outt of this bracket that will not the part of function thats why it is {} border of function.   

// function mera_basic_fuction(){
//     let accessing_html_element = document.querySelector('.text-screen')
//     let for_prompt = prompt('Are you sure you want to access in our Website','Yes I want')
//     let element_creation = document.createElement('h2')
//     element_creation.innerText=(for_prompt)
//     accessing_html_element.appendChild(element_creation)
//     console.log(element_creation)
// }


//Advanced function

//In basic function you make an function and fucntion name in this function you just replace function and function name with a variable and variable name and you say to browser that this variable is equal to fucntion and inthis case you dont need to write full name of function instead you write its short-form which is this () => 

//Way of call the advanced function is same as basic function calling just replace in onclick function name with variable name that you made and this will work definitely and also put this ()


// let function_on_button = () => {
//     let accessing_html_element = document.querySelector('.text-screen')
//     let for_prompt = prompt('Are you sure you want to access in our Website','Yes I want')
//     let element_creation = document.createElement('h2')
//     element_creation.innerText=(for_prompt)
//     accessing_html_element.appendChild(element_creation)
//     console.log(element_creation)
// }

//Full anonymouse function

//In this function you dont need to write any of the attribute just make a variable and access that element or button by queryselector and store that element or buttton in variable and the way of call is you just write the name of variable 

// let function_on_button = () => {
//     let accessing_html_element = document.querySelector('.text-screen')
//     let for_prompt = prompt('Are you sure you want to access in our Website','Yes I want')
//     let element_creation = document.createElement('h2')
//     element_creation.innerText=(for_prompt)
//     accessing_html_element.appendChild(element_creation)
//     console.log(element_creation)
// }

// let for_clicking = ()=> {
//     let for_prompt = prompt('Are you sure you want access', 'Yes I want');
//     let parent_box = document.querySelector('.text-screen');
//     let creating_element = document.createElement('h2');
//     creating_element.innerText = (for_prompt);
//     parent_box.appendChild(creating_element);
//     console.log(creating_element);
// }

// let buttton = document.querySelector('.button');
// let outputScreen = document.querySelector('.text-screen');
// buttton.addEventListener('click' , ()=>{
//     let valuefPrompt = prompt('enter your value','your value');
//     let creationofElement = document.createElement('h2');
//     creationofElement.innerText = (valuefPrompt);
//     outputScreen.appendChild (creationofElement);
// });