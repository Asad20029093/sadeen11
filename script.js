// Welcome message when page loads
window.onload = function() {
    alert("Welcome to OCMT Student Website\n\nStudent: Sadeen Sedqi\nStudent ID: 202316221\nCourse: Internet Programming (503416)");
    
    // Also show in console
    console.log("Website loaded successfully");
    console.log("Student: Sadeen Sedqi");
    console.log("ID: 202316221");
};

// Function to show course details
function showCourse(courseNumber) {
    const detailsBox = document.getElementById("courseDetails");
    
    if (courseNumber === 1) {
        detailsBox.innerHTML = `
            <h4>INTERNET PROGRAMMING</h4>
            <p><strong>Course Code:</strong> 503416</p>
            <p><strong>Instructor:</strong> Dr. Supriya Pulparambil</p>
            <p><strong>Description:</strong> This course covers web development using HTML, CSS, and JavaScript.</p>
            <p><strong>Topics:</strong> HTML5, CSS3, JavaScript, Responsive Design</p>
            <p><strong>Status:</strong> Currently Enrolled</p>
        `;
        detailsBox.style.borderLeftColor = "#4DA6FF";
    }
    else if (courseNumber === 2) {
        detailsBox.innerHTML = `
            <h4>DATABASE SYSTEMS</h4>
            <p><strong>Course Code:</strong> 503415</p>
            <p><strong>Description:</strong> Introduction to database management systems and SQL.</p>
            <p><strong>Topics:</strong> SQL, Database Design, Normalization</p>
            <p><strong>Status:</strong> Currently Enrolled</p>
        `;
        detailsBox.style.borderLeftColor = "#00CC66";
    }
    else if (courseNumber === 3) {
        detailsBox.innerHTML = `
            <h4>SOFTWARE ENGINEERING</h4>
            <p><strong>Course Code:</strong> 503417</p>
            <p><strong>Description:</strong> Software development lifecycle and methodologies.</p>
            <p><strong>Topics:</strong> SDLC, Agile, UML, Testing</p>
            <p><strong>Status:</strong> Currently Enrolled</p>
        `;
        detailsBox.style.borderLeftColor = "#FF9900";
    }
    
    // Add animation
    detailsBox.style.transition = "all 0.5s";
}

// Function to open college website
function openCollegeSite() {
    // Open OCMT website in new tab
    window.open("https://www.ocmt.edu.om", "_blank");
    
    // Show message
    const detailsBox = document.getElementById("courseDetails");
    detailsBox.innerHTML = `
        <h4>REDIRECTING TO OCMT WEBSITE</h4>
        <p>Opening: https://www.ocmt.edu.om</p>
        <p>Please check your browser for new tab.</p>
        <p>If page doesn't open, check pop-up blocker settings.</p>
    `;
    detailsBox.style.borderLeftColor = "#FF0066";
    
    // Reset after 3 seconds
    setTimeout(function() {
        detailsBox.innerHTML = `
            <h4>COURSE DETAILS</h4>
            <p>Click any course button to see details</p>
        `;
        detailsBox.style.borderLeftColor = "#4DA6FF";
    }, 3000);
}

// Optional: Reset function
function resetDetails() {
    const detailsBox = document.getElementById("courseDetails");
    detailsBox.innerHTML = `
        <h4>COURSE DETAILS</h4>
        <p>Click any course button to see details</p>
    `;
    detailsBox.style.borderLeftColor = "#4DA6FF";
}