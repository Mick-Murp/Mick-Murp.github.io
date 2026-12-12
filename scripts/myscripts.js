/* Helping Kamil in his labs and the module notes assisted greatly */

const yearGrades = {
  year1: [
    { module: "Software Development 1", grade: "A" },
    { module: "Critical Skills Development", grade: "A" },
    { module: "Computer Architecture", grade: "A" },
    { module: "Discrete Mathematics 1", grade: "B+" },
    { module: "Visual Design and User Experience", grade: "B+" },
    { module: "Business & Information Systems ", grade: "B-" },
    { module: "Software Development 2", grade: "A" },
    { module: "Database Fundamentals", grade: "A" },
    { module: "Statistics", grade: "A" },
    { module: "Operating Systems Fundamentals", grade: "A" },
    { module: "Social Media Communications", grade: "B+" },
    { module: "Systems Analysis ", grade: "C+" },
  ],
  year2: [
    { module: "Discrete Mathematics 2", grade: "A" },
    { module: "Software Quality Assurance and Testing", grade: "A" },
    { module: "Software Development 3", grade: "B+" },
    { module: "Advanced Database Technologies", grade: "B+" },
    { module: "Network Fundamentals", grade: "B+" },
    { module: "Client-Side Web Development", grade: "B+" },
    { module: "Software Development 4", grade: "A" },
    { module: "Routing & Switching Essentials", grade: "A" },
    { module: "Management Science", grade: "A" },
    { module: "Information Security", grade: "B+" },
    { module: "Project", grade: "B+" },
    { module: "Data Administration and Analysis", grade: "B" },
  ],
  year3: [
    { module: "Operating Systems", grade: "A3" },
    { module: "Big Data Technologies", grade: "B2" },
    { module: "Sustainable Data Structures and Algorithms", grade: "B1" },
    { module: "Digital Transformation", grade: "A1" },
    { module: "Server-Side Web Development", grade: "C1" },
    { module: "Experiential Learning", grade: "PS" },
  ],
  year4: [
    { module: "Module 8", grade: "Grade 1" },
    { module: "Module 9", grade: "Grade 2" },
  ],
};

const education_data = document.getElementById("education-tbody");
const yearButtons = document.querySelectorAll(".year-button");

function showYear(year) {
  const rows = yearGrades[`year${year}`].map(({ module, grade }) => {
    const row = document.createElement("tr");
    const moduleCell = document.createElement("td");
    const gradeCell = document.createElement("td");

    moduleCell.textContent = module;
    gradeCell.textContent = grade;
    row.append(moduleCell, gradeCell);

    return row;
  });

  education_data.replaceChildren(...rows);

  /* Checks each button on each function call and sets aria pressed to true/false for styling what year is shown*/
  yearButtons.forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.id === `year${year}-button`),
    );
  });
}

function showYear1() {
  showYear(1);
}

function showYear2() {
  showYear(2);
}

function showYear3() {
  showYear(3);
}

function showYear4() {
  showYear(4);
}

document.getElementById("year1-button").addEventListener("click", showYear1);
document.getElementById("year2-button").addEventListener("click", showYear2);
document.getElementById("year3-button").addEventListener("click", showYear3);
document.getElementById("year4-button").addEventListener("click", showYear4);

showYear(1);


// Gets button and the websites saved current theme (Dark or Light mode)
const light_dark_mode = document.getElementById("dark-light");
const currentTheme = localStorage.getItem("theme");

// Checks if the theme has a dark value or if the users system preference is the same as dark mode
let isDark =
  currentTheme === "dark" ||
  (currentTheme === null &&
    window.matchMedia("(prefers-color-scheme: dark)").matches);

// Flips from light to dark or vice versa 
function updateTheme() {
  document.documentElement.dataset.theme = isDark ? "dark" : "light";
  light_dark_mode.setAttribute("aria-pressed", String(isDark));
}

updateTheme();

// Flips the boolean then runs the update function, saves the boolean as either dark or light for when page refreshes and needs to know
light_dark_mode.addEventListener("click", () => {
  isDark = !isDark;
  updateTheme();
  localStorage.setItem("theme", isDark ? "dark" : "light");
});