let main = document.querySelector("#main");

async function fetchData(){
    let data = await fetch("https://fakestoreapiserver.reactbd.org/api/products");
    let newData = await data.json();

    console.log(newData);

    newData.data.forEach(element => {
        let div = document.createElement("div");
        div.classList.add("card");

        let img = document.createElement("img");
        let h2 = document.createElement("h2");

        img.src = element.image;
        h2.textContent = element.title;

        div.appendChild(img);
        div.appendChild(h2);
        main.appendChild(div);
    });
}

fetchData();

let btn = document.querySelector("#btn");
let icon = btn.querySelector("i");

btn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    } else {
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }
});