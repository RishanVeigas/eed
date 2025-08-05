//console.log(a);//undefined (hoisting over there)

var a=2.665;
console.log(a);

//console.log(b);

let b=10;//Uncaught ReferenceError. let is a global scope var
console.log(b);
{
    let b=100;
    var a=20;
    console.log(b);
}
console.log(b);
console.log(a);
const c=30;//also global scope can't declare
console.log(c);
var name="Rishan";
function greet(name){
        console.log("Hello"+name);
}
