let links = document.querySelector('#navLinks');
let navicon = document.querySelector('#navicon');

function showHide(){
    links.classList.toggle('hidden');
}

navicon.addEventListener('click', showHide);

let element = document.querySelector('#header');

element.style.color = "orange";

let newElementInput = document.querySelector('#name');
let html = document.querySelector('html');
let body = document.querySelector('body');
let submitButton = document.querySelector('#submit');

function addNewElement(){
    let newElement = document.createElement('p');
    newElement.innerText= newElementInput.value;
    body.appendChild(newElement);
}
submitButton.addEventListener('click', addNewElement);
