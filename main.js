// 1) Напишите функцию для извлечения чисел - это функция которая принимает строку и возвращает массив всех чисел в строке 
// Пример: 

const extractNumbers = (str) => {
    return (str.match(/\d/g)).map(Number);
};

console.log(extractNumbers("a1fg5hj6")); 

extractNumbers("a1fg5hj6") 

//2
const Numbers = (current = 0, next = 1) => {
    if (current > 144) return;

    console.log(current)

    Numbers(next, current + next)
}

Numbers()

//3
const PRODUCTS_API = 'https://fakestoreapi.com/products';

const getData = async () => {
    try {
        const response = await fetch(PRODUCTS_API);
        const data = await response.json();

        data.forEach(product => {
            console.log(product.title);
        });

    } catch (error) {
        console.error('Не удалось получить данные:', error.message);
    }
};

getData();

//4
const buttons = document.querySelector(".buttons");

buttons.addEventListener('click', (event) => {
    const target = event.target;

    if (target.tagName === 'BUTTON') {
        const color = target.textContent;
        
        document.body.style.backgroundColor = color;
        
        console.log(color);
    }
})

//5
const btn = document.querySelector('.block-btn');
const block = document.querySelector('.block');

btn.onclick = () => {
    block.classList.toggle('hidden');
};

//6
const interval = document.querySelector('.interval');

let number = 0;

const intervalId = setInterval(() => {
    number++;
    interval.innerText = number;
    if (number >= 100) {
        clearInterval(intervalId); 
    }
}, 1);

//7

const btnJson = document.querySelector('.json-click');

const fetchData = async () => {
    try {
        const response = await fetch('test.json');
        const data = await response.json();

        console.log(data);
        
    } catch (error) {
        console.error('Произошла ошибка:', error.message);
    }
};

btnJson.addEventListener('click', fetchData);







