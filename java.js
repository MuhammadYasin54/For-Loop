for (var i = 1; i <= 5; i++) {
    console.log('i', i);

    for (var j = 1; j <= 4; j++){
        console.log('j', j);

        for (var k = 1; k <=3; k++) {
            console.log('k', k);
        }
    }
}

for (var i = 1; i <= 5; i++) {
    for (var j = 2; j <=4; j++) {
        console.log(i * j);
 }
}

// Question 

var StudentNames = ['Muhammad Ahmed', 'Muhammad Ali', 'Muhammad Mustafa', 'Syed Ahmed', 'Syed Ali', 'Syed Mustafa', 'Abdul Ahmed', 'Abdul Ali', 'Abdul Mustafa'];

for (var i = 1; i < StudentNames.length; i++){
    console.log(StudentNames[i]);
}

// Question 

var firstName = ['Muhammad', 'Syed', 'Abdul'];
var studentNames = ['Ahmed', 'Ali', 'Mustafa'];


for (var i = 0; i < firstName.length; i++) {
    for (var j = 0; j < studentNames.length; j++) {
        var fullName = firstName[i]+' '+ studentNames[j];
        console.log(fullName);

    }
}

// Question 01

var name ='Hello World'
for (var i=1; i <= 5; i++){
    console.log(i , 'Hello');
}

// Question No 02

for (var i = 1; i <=10; i++) {
    console.log(i);
}

// Question no 03

var inputNumber =+prompt('Enter a Number to print its multiplication table');
var inputuser = +prompt ('Enter Length of Multiplication Table');

for (var i = 1; i <= inputuser; i++) {
    console.log(inputNumber +'x'+ i +  '=' + inputNumber*i);
}

// // Question no 04

var mobileNames =[ 'Nokia', 'Samsung', 'Apple', 'Sony', 'Huawei'];

for (var i=0; i< mobileNames.length; i++) {
    console.log(mobileNames[i]);

}

// // Question no 05

var fruitName = ['apple', 'banana', 'mango', 'orange', 'strawbery'];

for (var i = 0; i < fruitName.length; i++) {
    console.log (fruitName[i]);
    
}
for (var j=0; j < fruitName.length; j++ ) {
console.log ('Element at index', j , 'is', fruitName[j]);
}

// // Question no 06

var inputuser = +prompt ('Enter Number of items');
var arr =[];
console.log('Number of Items', inputuser);
console.log ('Items');

for (var i = 1; i <= inputuser; i++){
var inputuser2 =prompt('Enter value for index' +' '+  i);    
arr.push(inputuser2);

}
console.log(arr);
 
for (var j=0; j < arr.length; j++) {
    console.log(arr[j]);
}


// Question NO 07

console.log ("Counting:");
for (var n=1; n <= 15; n++){
console.log (n);    
}

console.log ("Reverse Counting:");
for (var n=10; n>=1; n--){
    console.log ( n);
}

console.log ("Even");

for (n=0; n<=20; n++){
  if (n%2==0){
  console.log (n);
}
}

console.log ("Odd");

for (n=0; n<=20; n++){
  if (n%2!=0){
  console.log (n);
}
}

console.log ('Series');

for (n=2; n<= 20; n++  ) {
    if (n%2==0) {
        console.log (n+ 'k');

    }
}

// // Question No 08

var arr = ['Cake', 'Apple Pie', 'Cookie', 'Chips', 'Patties'];

var inputuser =prompt ("Welcome to ABC Bakery. What do you want to order sir/ma'am'");
var found =false;

for (var n=0; n <= arr.length; n++) {
    if (inputuser==arr[n]) {
        found=true;
        break; 

    }
}
if (found) {
    console.log (inputuser+" is available at index "+ n + " in our bakery.");

}
else {
    console.log ("We are sorry! " + inputuser + " is not available in our bakery.");
}

// // Question No 09

var arr = [24,53,78,91,12];
var largest = arr [0]; 


for (var n=1; n<= arr.length; n++) {
    if (arr[n]>largest) {
        largest= arr[n];
    }
 

}
   console.log("Array Items: ",arr);
    console.log('The Largest Number is: '+ largest);

// // Question NO 10

var arr = [24,53,78,91,12];
var smallest = arr [0]; 


for (var n=1; n<= arr.length; n++) {
    if (arr[n]<smallest) {
        smallest= arr[n];
    }
 

}
   console.log("Array Items: ",arr);
    console.log('The Smallest Number is: '+ smallest);

// // Question no 11

var arr = [24,53,78,91,12];
var smallest = arr [0]; 
var largest = arr [0];

for (var n=1; n<= arr.length; n++) {
    if (arr[n]<smallest) {
        smallest= arr[n];
    }
    if (arr[n]>largest) {
        largest= arr[n];
 

}
   console.log("Array Items: ",arr);
    console.log('The Smallest Number is: '+ smallest);
    console.log('The  Number is: '+ largest);
}

// Question no 12

for (n=1; n<=20; n++) {
    console.log(n*5);
}

// // Question no 14

var scores = [12, 45, 3, 22, 34, 50];
var inputuser=+prompt ("Enter Desired Number that you want to stop the array");
var found =false;

for (var n=0; n<scores.length; n++) {
    console.log(scores[n]);
    if(scores[n]== inputuser){
        found =true;
        break;
    }
}
 if (!found) {
        console.log('Cannot find value');
  }
    

// Question no 15

var arr = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
]
for (var n=0; n < arr.length; n++) {
    console.log (arr[n]);
}
// // Question no 16

var inputUser =+prompt ("Enter any Number");

for (var n = inputUser; n  >= 0; n -= 0.5) {


    
    console.log(n);
}



// // Question no 17 

for (n=0; n<=20; n++) {
    if (n%2==0) {
        console.log (n,"is Even");
    }

    else{
       
            console.log (n,"is odd");
        
    

        }    }

// Question no 18 
 
var productVal =1;

for (var n=1; n<=7; n++) {
    
    if (n%2!==0) {
    console.log(n);
    productVal=productVal * n;
}
}
console.log ("The product of the odd integer from 1 to 7 is ",productVal);




// // Question no 19

var stars = '*'
 var inputUser =+prompt ("Enter the number");

 for (var n=1; n<=inputUser; n++) {
     console.log(stars);}
   for (var n=2; n<=inputUser; n++) 
    { console.log(stars); }

    for (var n=3; n<=inputUser; n++) {
         console.log(stars);}
        for (var n=4; n<=inputUser; n++) {
             console.log(stars);}
            for (var n=5; n<=inputUser; n++) {
                 console.log(stars);}
                for (var n=6; n<=inputUser; n++) {
                     console.log(stars);}
                    for (var n=7; n<=inputUser; n++) {
  
    console.log(stars);
    
 }
 
// //  Question no 20 -- A

var stars = '*****'

for (var i=1; i <= 4; i++) {
       console.log (stars);}
       for (var i=1; i <= 4; i++) {
       console.log (stars);}
       for (var i=1; i <= 4; i++) {
       console.log (stars);}
   
// //  Question no 20 -- B

var stars = '*'

for (var i=1; i <= 5; i++) {
    console.log (stars);
    stars= stars + '*';
       }

//  Question no 20 -- c

var stars = '*****'

for (var i = 5; i >= 1; i--) {
    console.log (stars);
     stars= stars.slice(0, -1);
   
       }
