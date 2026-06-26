//Function scope

/* function sub ()
{
    var a=10
    var b=20
    var c=a-b
    
}
console.log("Subtraction of two numbers is: "+c); //var is function scope so c is not accessible outside the function
sub()

function mul()
{
    let a=10
    let b=20
    let c=a*b

}
console.log("Multiplication of two numbers is: "+c); 
mul() //let is block scope so c is not accessible outside the function    

function div()
{
    const a=10
    const b=20
    const c=a/b
    

}  
console.log("Division of two numbers is: "+c); //
div()    */

//Block scope

if(true)
{
    var a=10;
}
console.log("Value of a is: "+a); //var is function scope so a is accessible outside the block

if(true)
{
    let b="true";
}
console.log("Value of b is: "+b); //let is block scope so b is not accessible outside the block

if(true)
{
    const c="false";
}
console.log("Value of c is: "+c); //const is block scope so c is not accessible outside the block