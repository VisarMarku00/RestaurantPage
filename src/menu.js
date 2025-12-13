let menuItems = [
  ["Fli", ["Flour", "Water", "Salt", "Yeast", "Honey"]],
  ["Burek", ["Flour", "Meat", "Sunflower Oil", "Water", "Salt", "Onions"]],
];

function menuItemsDisplay(itemsArray) {
  itemsArray.forEach((item) => {
    let menuItem = document.createElement("div");
    let name = document.createElement("h2");
    name.innerText = item[0];
    menuItem.append(name);
    let ul = document.createElement("ul");
    item[1].forEach((ingredient) => {
      let li = document.createElement("li");
      li.textContent = ingredient;
      ul.append(li);
    });
    menuItem.append(ul);
    menu.append(menuItem);
  });
}

export const menu = document.createElement("div");
let title = document.createElement("h1");
title.textContent = "Menu";

menu.append(title);
menuItemsDisplay(menuItems);
