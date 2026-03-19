let popupoverlay=document.querySelector(".popup-overlay")
let popupbox=document.querySelector(".popup-box")
let popupbutton=document.getElementById("popup-button")

popupbutton.addEventListener("click",function()
   { popupbox.style.display="block"
    popupoverlay.style.display="block"
   }
)

let cancelpopup=document.getElementById("cancel-popup")

cancelpopup.addEventListener("click",function(event){
    event.preventDefault()
     popupbox.style.display="none"
    popupoverlay.style.display="none"
})

//select continer,add-book,book-title-input,book-author-input,book-discription-input

let continer=document.querySelector(".continer")
let addbook=document.getElementById("add-book")
let booktitleinput=document.getElementById("book-title-input")
let bookauthorinput=document.getElementById("book-author-input")
let bookdiscriptioninput=document.getElementById("book-discription-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    let div=document.createElement("div")
    div.setAttribute("class","book-continer")
    div.innerHTML=` <h2>${booktitleinput.value}</h2>
            <h5>${bookauthorinput.value}</h5>
            <p>${bookdiscriptioninput.value}</p>
            <button onclick="deletebook(event)">delete</button>`
    continer.appendChild(div)
    popupbox.style.display="none"
    popupoverlay.style.display="none"

})

function deletebook(event){
    event.target.parentElement.remove()
}