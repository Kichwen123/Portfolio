# Victor Kichwen's Portfolio

A single-page portfolio built with React, Vite and Tailwind CSS.

## Features
- Sections for Home, About, Education, Skills, Experience, Projects and Contact
- Navbar with smooth scrolling
- Dark and light mode
- Typing animation for my roles
- Skill cards with icons and progress bars
- Project cards that link to my GitHub repositories
- CV download
- Contact form that opens the visitor's email app

## Steps I followed
1. Installed Node.js.
2. Set up the React project `my-portfolio` with Vite and Tailwind CSS.
3. Installed the packages with `npm install`.
4. Organised the page into components inside `src/components`.
5. Added my details and project links in `src/data.js`.
6. Added my photo, CV and project images to the `public` folder.
7. Added skill icons and styled the Skills section.
8. Ran the project with `npm run dev` and fixed errors, such as
   `ICONS` being declared twice in `Sections.jsx`.

## Project structure
```
my-portfolio/
├── public/          victor.jpeg, cv.pdf, Coffee.jpg, Students.jpg, Skills.jpg
├── src/
│   ├── components/  Navbar, Hero, Sections, Projects, Contact
│   ├── App.jsx
│   ├── ThemeContext.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

## How to run it
```
npm install
npm run dev
```
Then open the link shown in the terminal, usually http://localhost:5173.

## Contact
vkipchirchir582@gmail.com
