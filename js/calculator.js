function calculate(){

let P=document.getElementById("amount").value

let r=document.getElementById("rate").value/100/12

let n=document.getElementById("years").value*12

let emi=(P*r*(1+r)**n)/((1+r)**n-1)

document.getElementById("result").innerHTML="Monthly EMI: ₹"+emi.toFixed(2)

}