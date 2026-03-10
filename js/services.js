const container = document.getElementById("servicesContainer")

let services = JSON.parse(localStorage.getItem("services")) || []

services.forEach(service=>{

const div=document.createElement("div")

div.className="service-card"

div.innerHTML=`

<h3>${service.title}</h3>

<p>${service.description}</p>

<a href="https://wa.me/919339353770?text=Hello I want ${service.title}" target="_blank">

<button>Apply Now</button>

</a>

`

container.appendChild(div)

})