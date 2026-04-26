// let input = document.querySelector("#input");
// let btn = document.querySelector('#btn');
// let list = document.querySelector('#list');

// btn.addEventListener('click', () => {
//     let li = document.createElement("li");
//     list.appendChild(li);

//     let inputData = input.value;

//     li.innerHTML = `
//     <span>${inputData}</span>
//     <div class="btn-group">
//         <button class='delete-btn'>Delete</button>
//         <button class='completed-btn'>Completed</button>
//         <button class='reset-btn'>Reset</button>
//     </div>`;

//     li.querySelector(".delete-btn").addEventListener('click', () => {
//         li.remove();
//     });

//     li.querySelector(".completed-btn").addEventListener('click', () => {
//         li.querySelector("span").style.textDecoration = "line-through";
//     });

//     li.querySelector(".reset-btn").addEventListener('click', () => {
//         li.querySelector("span").style.textDecoration = "none";
//     });
// });
// let input = document.querySelector("#input");
// let btn = document.querySelector('#btn');
// let list = document.querySelector('#list');

// btn.addEventListener('click', () => {

//     if (input.value.trim() === "") return;

//     let li = document.createElement("li");

//     let inputData = input.value;

//     li.innerHTML = `
//         <span>${inputData}</span>
//         <div class="btn-group">
//             <button class='delete-btn'>Delete</button>
//             <button class='completed-btn'>Completed</button>
//             <button class='reset-btn'>Reset</button>
//         </div>
//     `;

//     list.appendChild(li);

//     li.querySelector(".delete-btn").addEventListener('click', () => {
//         li.remove();
//     });

//     li.querySelector(".completed-btn").addEventListener('click', () => {
//         li.querySelector("span").classList.add("completed");
//     });

//     li.querySelector(".reset-btn").addEventListener('click', () => {
//         li.querySelector("span").classList.remove("completed");
//     });

//     input.value = "";
// });
let input = document.querySelector("#input");
let btn = document.querySelector('#btn');
let list = document.querySelector('#list');

btn.addEventListener('click', () => {

    if (input.value.trim() === "") return;

    let li = document.createElement("li");

    let inputData = input.value;

    li.innerHTML = `
        <span>${inputData}</span>
        <div class="btn-group">
            <button class='delete-btn'>Delete</button>
            <button class='completed-btn'>Completed</button>
            <button class='reset-btn'>Reset</button>
        </div>
    `;

    list.appendChild(li);

    li.querySelector(".delete-btn").addEventListener('click', () => {
        li.remove();
    });

    li.querySelector(".completed-btn").addEventListener('click', () => {
        li.querySelector("span").classList.add("completed");
    })

    li.querySelector(".reset-btn").addEventListener('click', () => {
        li.querySelector("span").classList.remove("completed");
    });
    
    input.value = "";
});