// Student Information
let studentName = prompt("Enter Student Name:");
let attendance = Number(prompt("Attendance Percentage:"));
let midterm = Number(prompt("Midterm Score:"));
let finalExam = Number(prompt("Final Exam Score:"));
let assignment = Number(prompt("Assignment Score:"));
let tuitionPaid = prompt("Is Tuition Paid? (yes/no)");

if (tuitionPaid.toLowerCase() !== "yes") {

    console.log("You cannot view your results until tuition is paid.");

} else if (attendance < 75) {

    console.log("Student:", studentName);
    console.log("Status: Failed due to low attendance.");

} else {

    let total = midterm + finalExam + assignment;

    let grade;

    if (total >= 90) {
        grade = "A";
    } else if (total >= 80) {
        grade = "B";
    } else if (total >= 70) {
        grade = "C";
    } else if (total >= 60) {
        grade = "D";
    } else {
        grade = "F";
    }

    let status;

    if (grade === "F") {
        status = "Failed";
    } else {
        status = "Passed";
    }

    console.log("===== Student Result =====");
    console.log("Student:", studentName);
    console.log("Attendance:", attendance + "%");
    console.log("Total Score:", total);
    console.log("Grade:", grade);
    console.log("Academic Status:", status);

    // Bonus
    if (grade === "A") {
        console.log("Congratulations! You are eligible for a scholarship.");
    }

}