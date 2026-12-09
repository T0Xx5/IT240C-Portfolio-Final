// Project card data
// Credit for project 1 = https://www.booksontheharbor.com
// Credit for project 2 = https://www.voya.com/individuals/learn/budget-calculator
const projects = [
{title: "Harbor Books Website", description: "A responsive bookstore website developed to allow digital access to books and information about the book store. (NOT MY WEBSITE, I DON'T TAKE CREDIT FOR THIS WEBPAGE)", category: "Web",
image: 'images/image1.jpeg', alt: "Harbor Books Website image", skills: ['Html', 'CSS', 'JS']},
{title: "Personal Budget Calculator", description: "An interactive application that allows users to enter their income and expenses, calculate their total spending, and determine their reminding budget. (Screenshot from voya.com, not my website, I DON'T TAKE CREDIT FOR THIS WEBPAGE)", category: "Business",
image: 'images/image2.jpeg', alt: "Personal Budget Calculator image", skills: ['JavaScript', 'HTML', 'Form Validation']},
{title: "Interactive Campus Events Board", description: "An interactive website that allows users to explore campus events by category, and display additional information. (From assignment 9)", category: "Web",
image: 'images/image3.jpeg', alt: 'Interactive Campus Events Board From Assignemnt 9', skills: ['CSS', 'JavaScript', 'DOM Manipulation']},
{title: "Student Database Management System", description: "A database project designed to organize student records, retrieve information using SQL queries, and manage academic data efficiently. (Fictional project)", category: "Data",
image: 'images/image4.jpeg', alt: 'Example of Student Database Management System', skills: ['SQL','Database Design', 'Data Retrieval']}
];

// Dark mode toggle
const darkModeBtn = document.getElementById("darkModeToggle");
darkModeBtn.addEventListener("click", () => {
document.body.classList.toggle('dark-mode');
if (document.body.classList.contains('dark-mode')) {
    darkModeBtn.textContent = 'Light mode';
} else {
    darkModeBtn.textContent = 'Dark mode';
}
});

// Calls to empty projectCards div in HTML
const projectsContainer = document.querySelector("#projectCards");

// Renders project card filter buttons
function renderProjects(list) {
const filterButtons = document.querySelectorAll("#filters button");
filterButtons.forEach((button) => {

// If filter button clicked then turn green
button.addEventListener("click", (event) => {
button.classList.toggle("clicked");
filterButtons.forEach((b) => b.classList.remove("clicked"));
button.classList.toggle("clicked");

// category variable targets dataset category for project card
const category = event.target.dataset.category;
let list;
if (category === 'all') {
list = projects;
} else {
list = projects.filter((item) => item.category === category);
}
renderProjects(list); //Draws project cards
filterButtons.forEach((b) => b.classList.remove("active"));
button.classList.add("active");
});
});

//Form submission
const form = document.querySelector("#contactForm");
form.addEventListener("submit", (event) => {
event.preventDefault();

// Create variables for HTML form elements, set error messages to blank + trim
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const messageInput = document.querySelector("#message");
const nameError = document.querySelector("#nameError");
const emailError = document.querySelector("#emailError");
const messageError = document.querySelector("#messageError");
nameError.textContent = "";
emailError.textContent = "";
messageError.textContent = "";
const name = nameInput.value.trim();
const email = emailInput.value.trim();
const message = messageInput.value.trim();

// If name box is empty then print error message
if (name === "") {
nameError.textContent = "Please enter your name.";}

// If email doesn't include '@' and '.' then print error message
if(!email.includes("@") || !email.includes(".")) {
emailError.textContent = "Please enter your email address."}

// If message is less than 20 characters then print error message
if (message.length < 20) {
messageError.textContent = "Message must be at least 20 characters.";}

// If name, email and message meets requirements then print thank message + user entered name
if (name !== "" && email.includes('@') && email.includes('.') && message.length >= 20) {
const thank = document.querySelector("#thankYouMessage");
thank.textContent = `Thanks, ${name} !`;
form.classList.add("hidden");
}});

// Message character count
const message = document.getElementById("message");
const count = document.getElementById("count");
message.addEventListener("input", function() {
count.textContent = message.value.length
});

// Empty card element
projectsContainer.textContent = "";
for (const item of list) {

// Building card
const card = document.createElement("div");
card.classList.add("card");
const title = document.createElement("h3")
title.textContent = item.title;

// Shows description of project cards first, then skills button changes to skills
const projectImage = document.createElement("img");
projectImage.src = item.image;
projectImage.alt = item.alt;
const info = document.createElement("p");
info.textContent = item.description;
const skillsButton = document.createElement("button");
skillsButton.textContent = "Technical Skills";

// Showing skills false when site loads, shows skills when button is clicked
let showingSkills = false;

skillsButton.addEventListener("click", () => {
if (showingSkills) {
info.textContent = item.description;
skillsButton.textContent = "Technical Skills";
showingSkills = false;
} else {
info.textContent = item.skills;
skillsButton.textContent = "Description";
showingSkills = true;
}});

// Appends project card title, image, description, and skills button to the card
card.append(title, projectImage, info, skillsButton);
projectsContainer.appendChild(card);
}}

// Renders projects array as cards
renderProjects(projects);

// Footer w/ updating date
document.getElementById("year").textContent = new Date().getFullYear();