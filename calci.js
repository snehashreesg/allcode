// const a=document.querySelector(".abc")
// function calci(num){
//  a.value+=num   
// }
// function add(){
// const b=document.querySelector("button")
// const c=document.querySelector("button")
// const d=b+c
// }
// add()
// function sum(){
//     let sum=0
//     for(let i=1;i<=9;i++){
//         sum=sum+i
//     }
//     console.log(sum)

// }
// let n=Number(prompt("button"))
// sum(n)
var input=document.querySelector(".abc")
function calci(num){
    input.value+=num
}
function clearcalci() {
  input.value="";
}
function calc(){
  try{
    input.value=eval(input.value)
  }
  catch(Error){
    input.value="error";
}
}
function calci1(){
    input.value=input%value;
}