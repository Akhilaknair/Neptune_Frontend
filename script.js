const waitingDiv=document.querySelector(".waiting-div")
const waitingCount=document.getElementById(".waiting-count")
const docStatus=document.getElementById("doc-status")

docStatus.addEventListener("change",()=>{
        if(docStatus.value==="Pending"){
            waitingDiv.style.display="block"
        }
        else{
            waitingDiv.style.display="none"
            waitingCount.value=""
        }
})


document.querySelector(".add-button").addEventListener('click',()=>{
    document.querySelector(".modal-overlay").classList.add("show-overlay")

})

