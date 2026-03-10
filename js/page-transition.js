document.querySelectorAll(".page-link").forEach(link=>{

link.addEventListener("click",function(e){

e.preventDefault()

let url=this.href

document.body.classList.add("page-exit")

setTimeout(()=>{

window.location=url

},600)

})

})