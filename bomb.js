let timerEl = document.getElementById("timmer");
let defuserEl = document.getElementById("defuser");
let myImgEl = document.getElementById("myImg");
let msgEl = document.getElementById("msg");


let count = 10;

let interval = setInterval(()=>{

  count -= 1;
  timerEl.textContent = count;
  if(count ===0){
  myImgEl.src ="https://media.istockphoto.com/id/90506946/photo/fireball.jpg?s=612x612&w=0&k=20&c=Ft5Q7LFJl-PPLvv5vzg1noz697MOZwqq6PWvOKY4rUs=";
  msgEl.textContent="BOOM!!!!!!!";
  clearInterval(interval);
  timerEl.style.display ="none";
   msgEl.style.color ="red";
  }

},1000);

function onDefuse(){
   
   let userVal = defuserEl.value ;
   if(userVal === "defuse" && count > 0){
    myImgEl.src="https://tse1.mm.bing.net/th/id/OIP.vLQ92JEIVNhEJM2NA3O_jQHaEK?pid=Api&P=0&h=180";
    msgEl.textContent ="hurray u defuse the bomb";
    msgEl.style.color ="green";
     timerEl.style.display ="none";
     clearInterval(interval);

   }
   else{
      myImgEl.src ="https://media.istockphoto.com/id/90506946/photo/fireball.jpg?s=612x612&w=0&k=20&c=Ft5Q7LFJl-PPLvv5vzg1noz697MOZwqq6PWvOKY4rUs=";
  msgEl.textContent="BOOM!!!!!!!";
  clearInterval(interval);
  timerEl.style.display ="none";
  msgEl.style.color ="red";
   }
}