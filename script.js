"strict";
const addBtn = document.querySelector(".add-btn");
const dltBtn = document.querySelector(".dlt-btn");
const cngbtn = document.querySelector(".cng-btn");
const dgbtn = document.querySelector(".dg-btn");
const dnbtn = document.querySelector(".dn-btn");


let currentCard = 1;
const addTaskCrd = function(){
    const card = document.querySelector(`.card${currentCard}`)
    if (card) {
        card.classList.remove('hidden')
        currentCard++
    }
}

const deleteTask = function(){
    const selectNum = Number(prompt(`enter the number of the task you wanna remove?(1 - 6)`))
    if (selectNum <= 6) {
        const rmvCard = document.querySelector(`.card${selectNum}`)
        rmvCard.classList.add('hidden')
    }
    currentCard--   
}
const changeTask = function(){
    const cngNum = Number(prompt(`first enter the number of existing task`));
    const cngText = prompt(`now enter new task`);
    document.querySelector(`.h-${cngNum}`).textContent = cngText

}
const doingtask = function () {
    const doingNum = Number(prompt(`which task you wanna start doing?`))
    if (doingNum <= 6) {
        document.querySelector(`.box-${doingNum}`).style.justifyContent = 'center'


    }
}
const doneTask = function(){
    const doneNum = Number(prompt(`which task is completed?`))
    if (doneNum <= 6) {
        document.querySelector(`.box-${doneNum}`).style.justifyContent = 'end'


    }
}
addBtn.addEventListener('click' , addTaskCrd);
dltBtn.addEventListener('click' , deleteTask);
dgbtn.addEventListener('click', doingtask)
dnbtn.addEventListener('click' , doneTask)
cngbtn.addEventListener('click' , changeTask)
