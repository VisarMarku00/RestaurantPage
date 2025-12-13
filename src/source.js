import { homePage } from "./home.js";
import { menu } from "./menu.js";
import { contact } from "./contact.js";
import "./style.css";

const content = document.getElementById("content");
content.append(homePage);

const homePageButton = document.getElementById("homePage");
const menuButton = document.getElementById("menu");
const contactButton = document.getElementById("contact");

homePageButton.addEventListener("click", () => displayContent(homePage));
menuButton.addEventListener("click", () => displayContent(menu));
contactButton.addEventListener("click", () => displayContent(contact));

function displayContent(page) {
  const buttonContent = document.getElementById("content");
  buttonContent.textContent = "";
  buttonContent.append(page);
}
