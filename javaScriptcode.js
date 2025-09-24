

function Multiply(){
    let num1 = (document.getElementById("firstNumber").value);
    let num2 = (document.getElementById("secondNumber").value);
    document.getElementById("result").innerHTML = num1 * num2;
}

function Divide(){
    let num1 = (document.getElementById("firstNumber").value);
    let num2 = (document.getElementById("secondNumber").value);
    document.getElementById("result").innerHTML = num1 / num2;
}

truncate_string = function (str1, length) { 
if ((str1.constructor === String) && (length>0)) { 
     return str1.slice(0, length); 
     } 
    }; 
document.writeln(truncate_string("Robin Singh",4));

let str = "webmaster";
let str2 = str.split(",");
console.log(str2)