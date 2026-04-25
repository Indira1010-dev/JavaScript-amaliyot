const regEx = /^(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/
const myform=document.querySelector(".myform")
const message=document.querySelector(".message")

myform.addEventListener("submit",(e)=>{
    e.preventDefault()
        const text=myform.text.value
        const result=regEx.test(text)
    if(result){
        message.textContent="Testdan o'tdi";
    }
    else{
        message.textContent="Testdan o'tmadi";
    }

})