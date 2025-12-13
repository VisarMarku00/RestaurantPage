export const contact = document.createElement("div");
let title = document.createElement("h1");
title.textContent= "Contact Us";
let contactInformation = document.createElement("p");
contactInformation.textContent =
  "Phone number: +345 343 343 233";

contact.append(title, contactInformation);