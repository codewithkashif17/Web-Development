/* Develop an interactive Employee Attendance System using JavaScript DOM selection, loops,
 dialog boxes, conditional statements, and DOM manipulation. */

/* Question : 1. Display the names of five employees on the webpage using HTML parag raph elements. */

/* Question : 2. Use getElementsByTagName() to select all employee names. */

const employeeNames = document.getElementsByTagName("p");

/* Question : 3. Display the employee names in the browser console using a for loop . */

console.log("..............................");

console.log("Employee Names: ");

for (let i = 0; i < employeeNames.length; i++) {
  console.log(employeeNames[i].innerText);
}

console.log("..............................");

/* Question : 4. Use getElementsByClassName() to select employee names and display them  using a
for...of loop. */

console.log("Employee Names using getElementsByClassName(): ");

const emp3 = document.getElementsByClassName("emp3");

for (const employee of emp3) {
  console.log(employee.innerText);
}

console.log("..............................");

/* Question : 5. Use querySelector() to select and display the first employee's name. */
console.log("First Employee Name using querySelector(): ");

const firstEmployee = document.querySelector(".emp1");

console.log(firstEmployee.innerText);

console.log("..............................");

/* Question : 6. Use querySelectorAll() to select all employee names and display them  using the
forEach() method. */
console.log("Employee Names using querySelectorAll(): ");

const allEmployees = document.querySelectorAll("p");

allEmployees.forEach((employee) => {
  console.log(employee.innerText);
});

console.log("..............................");

/* Question : 7. Use the prompt() dialog box to ask the user to enter an employee's name. */
const employeeName = prompt("Enter the employee's name: ");

/* Question : 8. Use the confirm() dialog box to ask the user whether they want to mark the employee's
attendance. */

const markAttendance = confirm(
  `Do you want to mark attendance for ${employeeName}?`,
);

/* Question : 9. If the user confirms:
o Create a new p aragraph element using createElement().
o Display the employee's name followed by the status Present.
o Set the text color to green. */

if (markAttendance) {
  const attendanceParagraph = document.createElement("p");
  attendanceParagraph.innerText = `${employeeName} - Present`;
  attendanceParagraph.style.color = "green";
  document.body.appendChild(attendanceParagraph);
} else {
  const attendanceParagraph = document.createElement("p");
  attendanceParagraph.innerText = `${employeeName} - Attendance not marked`;
  attendanceParagraph.style.color = "red";
  document.body.appendChild(attendanceParagraph);
}

/* Question : 10. If the user cancels:
o Display the em ployee's name followed by Attendance not marked.
o Set the text color to red. */

/* Question : 11. Insert the newly created paragraph into the webpage using append() */
