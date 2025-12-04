// const a=document.querySelector(".aa")
// function change(){
//     a.innerHTML=(new Date().toLocaleTimeString())
// }
const a=document.querySelector(".text1")
const b=document.querySelector(".text2")
const c=document.querySelector(".text3")
const d=document.querySelector(".text4")

function change(){
    const now = new Date()
    b.innerHTML = now.getHours()   
    c.innerHTML = now.getMinutes()  
    d.innerHTML = now.getSeconds()

}