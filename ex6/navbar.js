const navbar = document.getElementById("navBar");

navbar.setAttribute("id", "socialNetworkNavigation");

const list = navbar.querySelector("ul");

const newItem = document.createElement("li");
const logoutText = document.createTextNode("Logout");

newItem.appendChild(logoutText);
list.appendChild(newItem);

const firstItem = list.firstElementChild;
const lastItem = list.lastElementChild;

console.log(firstItem.textContent); 
console.log(lastItem.textContent); 
