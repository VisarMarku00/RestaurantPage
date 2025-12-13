export const homePage = document.createElement("div");
let title = document.createElement("h1");
title.textContent= "Visar's Place";
let introduction = document.createElement("p");
introduction.textContent =
  "This is a classic Albanian Restaurant. With traditional food and beverages.";
let workingHours = document.createElement("p");
workingHours.textContent =
  "We are open every day from 9AM to 12AM. No need for reservations come any time you please.";
let location = document.createElement("p");
location.textContent= "Ulpiane, Fontana, Prishtine, 10000";

homePage.append(title, introduction, workingHours, location);