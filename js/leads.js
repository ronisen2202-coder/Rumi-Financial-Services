function saveLead(e){

e.preventDefault()

let leads = JSON.parse(localStorage.getItem("leads")) || []

let lead = {

name:document.getElementById("name").value,
phone:document.getElementById("phone").value,
email:document.getElementById("email").value,
service:document.getElementById("service").value,
message:document.getElementById("message").value

}

leads.push(lead)

localStorage.setItem("leads",JSON.stringify(leads))

alert("Your request submitted")

e.target.reset()

}