# Hewen & Nabila Portfolio
ITC 240 Web Fluency, Fall 2026
Students: Hewen Chen and Nabila N AfifChaouch | UMB emails: hewen.chen001@umb.edu,
N.AfifChaouch001@umb.edu


## About this project
We created this portfolio website to present our academic projects, technical skills, educational backgrounds, and professional experience. Our goal is to introduce ourselves to potential employers and demonstrate our abilities in information technology. Through this project, we applied what we learned in HTML, CSS, and JavaScript to build a responsive and interactive website.


## Live site
Currently not published, plan on publishing.


## Features
One short entry per JavaScript feature. For each, write the feature name,
the event it uses, and 1 or 2 sentences on how it works, in your own words.

## Dark Mode
Event: click
When the user clicks the Dark mode button, the website switches between light and dark mode. The button text also changes depending on the current mode.

## Dynamic Project Cards
Event: None
All our project information is stored in a JavaScript array. We created the renderProjects function to display each project automatically on the website instead of writing each project card directly in HTML.

## Project Category Filtering
Event: click
When the user selects a category, JavaScript filters the projects and displays only those that belong to the selected category. Clicking the All button displays all the projects again.

## Contact Form Validation, Char Counter + Errors
Events: input
To ensure that visitors complete the contact form correctly, we added a character counter that updates as they type their message and if statements that look for a name and valid email. When they click the Send button, JavaScript checks that the name is not empty, the email address has the required format, and the message contains at least 20 characters, displaying error messages if any of these conditions are not met.

## Technical Skills Buttons
Event: click
To give visitors more information about our projects, we included a button that displays the technical skills used to develop each project. Visitors can click the same button again to return to the project description.


## How to run it
1- Download the project folder to your computer.
2- Launch Visual Studio Code or any code editor and open the project folder.
3- Locate the index.html file.
4- Right-click on the file and select Open with Live Server.
5- The website will open in your browser, where you can
explore and test its interactive features.


## Files
-index.html: Contains the structure and content of our website.
-styles.css: Controls the design, layout, colors, and responsive mobile interface.
-script.js: Manages the interactive features of our website.
-images (folder): Contains our profile pictures and project images.
-README.md: Provides information about our project and instructions on how to run it.


## What I learned
One section per partner, labeled with their name. 4 to 6 sentences each about
what you learned about HTML, CSS, the DOM and events.

## Hewen
Through the process of completing this project, I've been able to refine my understanding of HTML, CSS, the DOM structure, and the utilization of events. I've learned that in any of the three languages: HTML, CSS and JavaScript, everything is case sensitive. For example, I couldn't get two of the four project images to load until I found two capitalized "I"s, this showed me the importance of ensuring the code I write is correct. I also learned the impact that the DOM can have on a webpage and how it allows web developers more flexibility in their JavaScript file.

## Nabila 
Through this project, I improved my understanding of HTML, CSS, and JavaScript. I learned how to organize website content using HTML and create a responsive layout using CSS. I also developed a better understanding of the DOM and how JavaScript can modify website content dynamically. Working with event listeners helped me understand how to make a website interactive. This project also helped me improve my debugging and problem solving skills.


## A problem I solved
One section per partner, labeled with their name. What broke, what you tried,
and what fixed it. Be specific.

## Hewen
I was initially unable to load the first two images in my projects array. At first I was under the impression that I had downloaded the images as a png or jpg, but the images had the correct extentions: jpeg. The correction that solved the issue was changing the "Image" tags in my array to "image", this change allowed my image1.jpeg and image2.jpeg to load on the website.

## Nabila
During this project, I had an issue with some images that were not showing on the website. To understand
the problem, I checked the image folder and compared the file names with the paths in JavaScript. I realized
that I was using the wrong file extensions. Once I corrected them, the images appeared on the website.
This helped me understand the importance of using correct file names and paths.


## Who did what
What each partner built or wrote, in a few sentences each.

## Hewen
We contributed to troubleshooting issues on the coding and worked together on the mentioned elements below.
I worked on the projects array, technical skills button functionality, dark mode button functionality and styling for various elements of the page, including the responsive mobile interface. 

## Nabila
I worked closely with Hewen throughout the development of our portfolio website. We contributed to writing
the HTML, CSS, and JavaScript code, exchanged ideas,
and helped each other solve technical problems.

## Credits
Where each image came from. Any tutorial, website or AI tool you used,
and what you used it for. If you used none, write "None".

Credit for project 1 image = https://www.booksontheharbor.com

Credit for project 2 image = https://www.voya.com/individuals/learn/budget-calculator

Credit for project 3 image = Assignment 9

Credit for project 4 image = https://github.com/SAZZZO99/Student-Database-Management-System

I used this website to assist with making my Dark Mode button work.
^https://oakharborwebdesigns.com/blog/how-to-add-dark-mode-to-your-website/

I used claude to assist with using the new Date() function.
