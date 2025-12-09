const studentName = "Muhammad Arsalan";
const studentRoll = "10348";
const studentClass = "10th Class";

let mathMarks = 85;
let scienceMarks = 92;
let englishMarks = 78;
let historyMarks = 88;
let geographyMarks = 90;

const maxMarksPerSubject = 100;
const totalSubjects = 5;

const totalMarks =
  mathMarks + scienceMarks + englishMarks + historyMarks + geographyMarks;

const maxTotalMarks = maxMarksPerSubject * totalSubjects;

const percentage = (totalMarks / maxTotalMarks) * 100;

let grade = "";
let remarks = "";

if (percentage >= 90) {
  grade = "A+";
  remarks = "Outstanding";
} else if (percentage >= 80) {
  grade = "A";
  remarks = "Excellent";
} else if (percentage >= 70) {
  grade = "B";
  remarks = "Very Good";
} else if (percentage >= 60) {
  grade = "C";
  remarks = "Good";
} else if (percentage >= 50) {
  grade = "D";
  remarks = "Average";
} else {
  grade = "F";
  remarks = "Failed";
}
const markSheetHTML = `
    <h2>Student Information</h2>
    <p><strong>Name:</strong> ${studentName}</p>
    <p><strong>Roll Number:</strong> ${studentRoll}</p>
    <p><strong>Class:</strong> ${studentClass}</p>
    
    <div class="result">
        <h3>All Subject Marks</h3>
        <p><strong>Mathematics:</strong> ${mathMarks} / ${maxMarksPerSubject}</p>
        <p><strong>Science:</strong> ${scienceMarks} / ${maxMarksPerSubject}</p>
        <p><strong>English:</strong> ${englishMarks} / ${maxMarksPerSubject}</p>
        <p><strong>History:</strong> ${historyMarks} / ${maxMarksPerSubject}</p>
        <p><strong>Geography:</strong> ${geographyMarks} / ${maxMarksPerSubject}</p>
        
        <hr>
        
        <h3>Final Results</h3>
        <p><strong>Total Marks:</strong> ${totalMarks} / ${maxTotalMarks}</p>
        <p><strong>Percentage:</strong> ${percentage.toFixed(2)}%</p>
        <p class="grade"><strong>Grade:</strong> ${grade}</p>
        <p><strong>Remarks:</strong> ${remarks}</p>
    </div>
`;
document.getElementById("output").innerHTML = markSheetHTML;
