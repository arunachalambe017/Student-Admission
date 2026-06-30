const form = document.getElementById("studentForm");
const errorMessage = document.getElementById("errorMessage");

form.addEventListener("submit", function (event) {

    event.preventDefault();

    validateForm();

});

function validateForm() {

    let fullName = document.getElementById("fullName").value.trim();

    let mobile = document.getElementById("mobile").value.trim();

    let email = document.getElementById("email").value.trim();

    let declaration = document.getElementById("declaration").checked;


    // Name Validation

    if (fullName === "") {

        errorMessage.innerHTML =
            "❌ Please enter Full Name";

        errorMessage.style.color = "red";

        return;
    }


    // Mobile Validation

    if (!/^[0-9]{10}$/.test(mobile)) {

        errorMessage.innerHTML =
            "❌ Enter valid 10 digit mobile number";

        errorMessage.style.color = "red";

        return;
    }


    // Email Validation

    if (!email.includes("@")) {

        errorMessage.innerHTML =
            "❌ Enter valid email address";

        errorMessage.style.color = "red";

        return;
    }


    // Declaration Validation

    if (!declaration) {

        errorMessage.innerHTML =
            "❌ Please accept declaration";

        errorMessage.style.color = "red";

        return;
    }


    // Student Object

    let studentData = {

        fullName: fullName,

        mobile: mobile,

        email: email

    };


    // Get Existing Students

    let students =
        JSON.parse(localStorage.getItem("students")) || [];


    // Add New Student

    students.push(studentData);


    // Save All Students

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );


    // Student Count

    let totalStudents = students.length;


    // Success Message

    errorMessage.innerHTML =
        `✅ Registration Successful | Total Students: ${totalStudents}`;

    errorMessage.style.color =
        "green";


    // Alert

    alert(
        `Student Registered Successfully!\nTotal Students: ${totalStudents}`
    );


    // Reset Form

    form.reset();

}



// ==========================
// SHOW STUDENTS
// ==========================

function showStudents() {

    let students =
        JSON.parse(localStorage.getItem("students")) || [];

    console.log(students);

    alert(
        "📋 Total Students Registered: " +
        students.length
    );

}