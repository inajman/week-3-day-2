
const container = document.getElementById("container");
console.log(container);

const lists = document.querySelectorAll("ul.list");


const richard = lists[0].children[1];
richard.textContent = "Richard";


lists[1].children[1].remove();


const myName = "Ilan"; 

for (const list of lists) {
    list.firstElementChild.textContent = myName;
    list.classList.add("student_list");
}

lists[0].classList.add("university", "attendance");

container.style.backgroundColor = "lightblue";
container.style.padding = "15px";

for (const item of document.querySelectorAll("ul.list li")) {
    if (item.textContent.trim() === "Dan") {
        item.style.display = "none";
    }
}

richard.style.border = "1px solid black";

document.body.style.fontSize = "20px";

if (container.style.backgroundColor === "lightblue") {
    const x = lists[0].firstElementChild.textContent;
    const y = lists[0].lastElementChild.textContent;

    alert(`Hello ${x} and ${y}`);
}
