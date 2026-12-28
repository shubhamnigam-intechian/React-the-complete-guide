const title = document.getElementById("title");
const changeBtn = document.getElementById("changeBtn");

changeBtn.addEventListener("click",()=>{
    if(title.textContent == "Changed"){
        title.textContent = "Normal";
    }
    else{
        title.textContent = "Changed";
    }
    
});
