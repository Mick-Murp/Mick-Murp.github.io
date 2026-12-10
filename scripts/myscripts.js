/* Helping Kamil in his labs and the module notes assisted greatly */

const yearGrades = {
  year1: [
    { module: "Module 1", grade: "Grade 1" },
    { module: "Module 2", grade: "Grade 2" },
    { module: "Module 3", grade: "Grade 3" },
    { module: "Module 4", grade: "Grade 4" },
    { module: "Module 5", grade: "Grade 5" },
    { module: "Module 6", grade: "Grade 6" },
    { module: "Module 7", grade: "Grade 7" },
    { module: "Module 8", grade: "Grade 8" },
    { module: "Module 9", grade: "Grade 9" },
    { module: "Module 10", grade: "Grade 10" },
    { module: "Module 11", grade: "Grade 11" },
    { module: "Module 12", grade: "Grade 12" },
  ],
  year2: [
    { module: "Module 4", grade: "Grade 1" },
    { module: "Module 5", grade: "Grade 2" },
  ],
  year3: [
    { module: "Module 6", grade: "Grade 1" },
    { module: "Module 7", grade: "Grade 2" },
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
    button.setAttribute("aria-pressed", String(button.id === `year${year}-button`));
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