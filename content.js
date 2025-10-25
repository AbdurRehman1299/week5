 /***1. To write some content on web page ***/
console.log('hello2');



/*** 2. Use html in script ***/
console.log('<b>hello2</b>');



/*** 3. variables ***/

var x = "john wick";
var x = "jason statham";

let y = "var 2";
let y = "var 3"; // let does allow re declaratoin

const z = "abc";
z = 123;

console.log(z);

/*** 4. Data types  ***/
string, number, boolean, object, undefined
var x;
x = "a";
x = 1.5;
x = true;
x = ["1", "name", "true"];
x = {"name":"abc", "id":1};
console.log(typeof(x) );



/*** 5. comparison operator  ***/
var a = 55;
var b = 54;

console.log(a === b);



/*** 6. if statement   ***/
if(6 === 6){
	console.log("both are equal");
}
else{
	console.log("both are not equal");	
}



/*** 7. Switch Statement   ***/
var x = 3;
switch(x){
	case 1:
		console.log('value is 1');
		break;
	case 2:
		console.log('value is 2');
		break;
	default:
		console.log('value is something else');
}



/*** 8. alert box   ***/
alert('this is a alert box');	

	

/*** 9. confirm box   ***/
var ans = confirm('this is a confirm box');	
console.log(ans);



/*** 10. prompt box   ***/
var ans = prompt('what do you want to study ??');	
console.log(ans);



/*** 11. Functions   ***/

abc();

function abc(){
	alert('hello from function');
}




/*** 12. Events   ***/
	// <!-- onclick, ondblclick, oncontextmenu (right click), onmouseenter, onmouseout, onkeypress (in body and form only), onresize, onload  -->

function fun(){
	alert('hello there');
}




/*** 13. while loop   ***/

var i = 0;
while(i < 5){
	console.log('value of i is = ' + i + `<br>`);
	i++;
}





/*** 14. For loop   ***/
for (i = 0; i <= 6; i++){
	console.log('i = ' + i + `<br>`);
}



/*** 15. Do while loop   ***/
let i = 1;
do{
	console.log('value of i = ' + i + `<br>`);
	i++;
}
while(i <= 10);

// For Each loop

let arr = [1, 2, 3, 4, 5];

arr.map((i) => {
	console.log(i);
});



/*** 16. Arrays   ***/
var arr = [10,"20",true,null,50];
for (var i = 0; i < arr.length; i++) {
	document.write(arr[i] + '<br>');
}






/************************** 18. Array Methods  *************************/
/*** 18.1. Sort  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.sort();
document.write(arr + '<br>');



/*** 18.2. Reverse  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.sort();
document.write(arr + '<br>');
arr.reverse();
document.write(arr + '<br>');




/*** 18.3. Pop (delete last variable)  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.pop();
document.write(arr + '<br>');





/*** 18.4. Push (insert at last index)  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.push(40);
document.write(arr + '<br>');




/*** 18.5. shift (delete value from 1st index (reverse to pop))  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.shift();
document.write(arr + '<br>');




/*** 18.6. unshift (insert value at 1st index (reverse to push))  ***/
var arr = new Array(30,20,10);
document.write(arr + '<br>');
arr.unshift('new');
document.write(arr + '<br>');





/*** 18.7. concat (merge 2 arrays into 1)  ***/
var arr1 = new Array(10,20,30);
var arr2 = new Array(40,50,60);
arr3 = arr1.concat(arr2);
document.write(arr3);




/*** 18.8. join (put all the values of array into single string)  ***/
var arr1 = new Array(10,20,30);
document.write(arr1 + '<br>');
var str = arr1.join(' ');
document.write(str);





/*** 18.9. slice (fetch two or more values form array)  ***/
var arr1 = new Array(10,20,30,40,50,60);
document.write(arr1 + '<br>');
var arr2 = arr1.slice(1);
var arr3 = arr1.slice(1,3);
var arr4 = arr1.slice(-3);
var arr5 = arr1.slice(-4,-1);
document.write(arr5 + '<br>');





/*** 18.10. splice (to insert or remove some value in between the array)  ***/
var arr1 = new Array(10,20,30,40,50,60);
document.write(arr1 + '<br>');
arr1.splice(2,0,'new1', 'new2');
arr1.splice(2,2,'new1', 'new2');
arr1.splice(2,1);
document.write(arr1 + '<br>');





/*** 18.11. isArray (to check whether the variable is array or not)  ***/
var arr1 = new Array(10,20,30,40,50,60);
var check = Array.isArray(arr1);

document.write(check + '<br>');





/*** 18.12. indexOf (to check the index of some value in array)  ***/
var arr1 = new Array(10, 20, 30, 40, 50, 60, 30);
var index = arr1.indexOf(30);
var index = arr1.indexOf(30,3);
document.write(index + '<br>');




/*** 18.13. lastIndexOf (to check the last index of some value in array)  ***/
var arr1 = new Array(10, 20, 30, 40, 50, 60, 30);
var index = arr1.lastIndexOf(30);
document.write(index + '<br>');




/*** 18.14. includes (to check whether some value exists in array or not)  ***/
var arr1 = new Array(10, 20, "abc", 40, 50, 60, 30);
var res = arr1.includes("Abc");
document.write(res + '<br>');





/*** 18.15. toString (to convert an array into string)  ***/
var arr1 = new Array(10, 20, "abc", 40, 50, 60, 30);
var res = arr1.toString();

document.write(typeof(res) + '<br>');





/*** 18.16. forEach (does not work with objects)  ***/
var arr1 = new Array(10, 20, "abc", 40, 50, 60, 30);

arr1.forEach(function(value){
	document.write(value + '<br>');
});

arr1.forEach(function(a, b){
	document.write('value is = ' + a + ' index = ' + b + ' <br>');
});



arr1.forEach(abc);

function abc(){
	document.write('hello');
}







/*** 18.19. For in loop (work with both arrays and objects)  ***/

var obj1 = {
	id: 1,
	name: 'john',
	marks: 76
}

var arr = [10,20,30,40];

for(var i in obj1){
	console.log(i + ' = ' + obj1[i]);
}






/*** 18.17. Object  ***/
var obj1 = {
	id:1,
	name:'abc',
	marks:76,
	subjects: Array('pf', 'oop','web'),
	hobbies: {
		hob1: 'watching movies',
		hob2: 'cricket',
		hob3: 'mma'
	}
}

document.write(obj1.subjects);





/*** 18.17. Object (create object then add values later)  ***/

var obj = new Object();
obj.name = "abc";

document.write(obj.name);





/*** 18.18. Array of Object  ***/
var student1 = {
	id: 1,
	name: "john",
	marks: 76
}

var student2 = {
	id: 2,
	name: "jason",
	marks: 84
}

var arr1 = [student1, student2]; 
document.write(arr1[1].name);








/*** 18.19. map function (to apply some operation on all the elements of the array)  ***/

var arr = new Array(1,2,3,4,5);

var arr2 = arr.map( (val) => {
	return val * 4;
});

console.log(arr2);








/******************* 18.20. string methods  *********************/
/*** 18.20.1. length  ***/

var str = "what are you guys doing ?";
console.log(str.length);



/*** 18.20.2. toLowerCase  ***/

var str = "WHAT are you guys DOING ?";
console.log(str.toLowerCase());




/*** 18.20.3. toUpperCase  ***/

var str = "WHAT are you guys DOING ?";
console.log(str.toUpperCase());




/*** 18.20.4. includes (check whether sub string is present in the string or not (returns true/false))  ***/

var str = "WHAT are you guys DOING ?";
console.log(str.includes('guys'));





/*** 18.20.5. startsWith (check whether string is starting from a word or not)  ***/

var str = "what are you guys doing ?";
console.log(str.startsWith('what'));





/*** 18.20.6. endsWith (check whether string is ending on a word or not)  ***/

var str = "what are you guys doing?";
console.log(str.endsWith('doing?'));





/*** 18.20.7. search (check whether sub string is present in the string or not (returns index))  ***/

var str = "what are you guys doing?";
console.log(str.search('doing?'));





/*** 18.20.8. match (search a word and create an array of all occurances)  ***/

var str = "what are you guys doing what?";
console.log(str.match(/what/g));





/*** 18.20.9. indexOf (return the index (similar to search))  ***/

var str = "what are you guys doing what?";
console.log(str.indexOf('what'));





/*** 18.20.10. lastIndexOf (return the last index (similar to search))  ***/

var str = "what are you guys doing what?";
console.log(str.lastIndexOf('what'));






/*** 18.20.11. replace   ***/

var str = "what are you guys doing what ?";
console.log(str.replace('what', 'updated'));
console.log(str.replace(/what/g, 'updated'));






/*** 18.20.12. trim   ***/

var str = "         word       ";
console.log(str);
console.log(str.trim());





/*** 18.20.13. charAt (returns the character present at specific index)   ***/
var str = "what are you guys doing what ?";
console.log(str.charAt(5));





/*** 18.20.14. charCodeAt (returns ASCII of a character)   ***/
var str = "what are you guys doing what ?";
console.log(str.charCodeAt(5));






/*** 18.20.15. charCodeAt (returns ASCII of a character)   ***/
var str = "what are you guys doing what ?";
console.log(str.charCodeAt(5));





/*** 18.20.16. split (breaks a string)   ***/
var str = "what are you guys doing what ?";
console.log(str.split(" "));





/*** 18.20.17. repeat (repeat a string)   ***/
var str = "what are you guys doing what ?";
console.log(str.repeat(3));





/*** 18.20.18. slice (fetches some word in between the string)   ***/
var str = "what are you guys doing what ?";
console.log(str.slice(3));
console.log(str.slice(0, 8));
console.log(str.slice(-5));




/*** 18.20.19. substr (similar to slice, 2,5 means start from 2 and get next 5)   ***/
var str = "what are you guys doing what ?";
console.log(str.substr(3, 10));





/*** 18.20.20. substr (similar to slice, 2,5 means start from 2 and get next 5)   ***/
var str = "what are you guys doing what ?";
console.log(str.substr(3, 10));





/*** 18.20.21. toString()   ***/
var n = 25;
var str = n.toString();
console.log(typeof(str));




/****************** 18.21. Number Methods   *****************/

/*** 18.21.1. string to number (converts string to number (both int and float))   ***/
var str = "25.44";
var num =  Number(str) ;
console.log(num);
console.log(typeof(num));






/*** 18.21.2. parseInt   ***/
var str = "25.5";
var num =  parseInt(str) ;
console.log(num);
console.log(typeof(num));





/*** 18.21.3. parseFloat   ***/
var str = "25.5";
var num =  parseFloat(str) ;
console.log(num);
console.log(typeof(num));




/*** 18.21.4. toFixed (show specific decimal values)   ***/
var num =  10.123456 ;
console.log(num.toFixed(2));






/*** 18.21.5. toPrecision (returns rounded value)   ***/
var num =  10.2;
var num =  10.8;
console.log(num.toPrecision(2));






/****************** 18.22. Math Methods   *****************/
// /*** 18.22.1. ceil   ***/
var num =  10.2;
console.log(Math.ceil(num));





/*** 18.22.2. floor   ***/
var num =  10.8;
console.log(Math.floor(num));




/*** 18.22.3. round   ***/
var num =  10.4;
console.log(Math.round(num));




/*** 18.22.4. trunc (returns integer value only)   ***/
var num =  10.4444;
console.log(Math.trunc(num));





// ** 18.22.5. max   **
console.log(Math.max(10,40,30.5, 28));





// ** 18.22.6. min   **
console.log(Math.min(10,40,30.5, 28));





// ** 18.22.7. random (returns value between 0 and 1)  **
console.log(Math.round(Math.random() * 100));






/****************** 18.23. Date Methods   *****************/
/*** 18.22.1. fetches date from system not from server because it is client side  ***/
var dt =  new Date();
console.log(dt);
console.log(dt.toDateString());
console.log(dt.getDate());
console.log(dt.getFullYear());
console.log(dt.getMonth());
console.log(dt.getDay());


console.log(dt.getHours());
console.log(dt.getMinutes());
console.log(dt.getSeconds());
console.log(dt.getMilliseconds());


// Adding 10 days in current date
dt.setDate(dt.getDate() + 10);


// Adding 4 months in current date
dt.setMonth(dt.getMonth()+4);



// Adding 2 years in current date
dt.setFullYear(dt.getFullYear() + 2);


console.log(dt.getFullYear() + '-' + (dt.getMonth() + 1) + '-' + dt.getDate());



var dt =  new Date('2019,01,26');

/***   **/