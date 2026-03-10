const leadsContainer = document.getElementById("leadsList")
const servicesContainer = document.getElementById("servicesList")

let leads = JSON.parse(localStorage.getItem("leads")) || []
let services = JSON.parse(localStorage.getItem("services")) || []

/* SERVICES */

function displayServices(){

servicesContainer.innerHTML=""

services.forEach((service,index)=>{

const div=document.createElement("div")

div.className="card"

div.innerHTML=`

<h3>${service.title}</h3>

<p>${service.description}</p>

<button onclick="editService(${index})">Edit</button>

<button onclick="deleteService(${index})">Delete</button>

`

servicesContainer.appendChild(div)

})

}

function addService(){

let title=document.getElementById("serviceTitle").value
let desc=document.getElementById("serviceDesc").value

services.push({

title:title,
description:desc

})

localStorage.setItem("services",JSON.stringify(services))

displayServices()

}

function deleteService(index){

services.splice(index,1)

localStorage.setItem("services",JSON.stringify(services))

displayServices()

}

function editService(index){

let newTitle=prompt("Edit Service Title",services[index].title)

let newDesc=prompt("Edit Description",services[index].description)

services[index].title=newTitle
services[index].description=newDesc

localStorage.setItem("services",JSON.stringify(services))

displayServices()

}

/* LEADS CRM */

function displayLeads(){

leadsContainer.innerHTML=""

leads.forEach((lead,index)=>{

const div=document.createElement("div")

div.className="card"

div.innerHTML=`

<h3>${lead.name}</h3>

<p>Phone: ${lead.phone}</p>

<p>Email: ${lead.email}</p>

<p>Service: ${lead.service}</p>

<p>Message: ${lead.message}</p>

<p>Status: ${lead.status || "New Lead"}</p>

<button onclick="markContacted(${index})">Mark Contacted</button>

<button onclick="deleteLead(${index})">Delete</button>

`

leadsContainer.appendChild(div)

})

}

function markContacted(index){

leads[index].status="Contacted"

localStorage.setItem("leads",JSON.stringify(leads))

displayLeads()

}

function deleteLead(index){

leads.splice(index,1)

localStorage.setItem("leads",JSON.stringify(leads))

displayLeads()

}

displayServices()
displayLeads()