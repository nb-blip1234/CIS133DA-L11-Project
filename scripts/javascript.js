/*
    Author: Nandika Bhargava (MEID: NAN2195867)
    Course: CIS133DA
    Section: #
    Lesson 11 Project
*/

// Displays the date and time the document was last modified inside the element with the id "lastModified"
document.getElementById("lastModified").innerHTML = document.lastModified;

// Shows an alert letting the user know the form has been submitted
function formSubmit() {
    alert("Thank you! Your form has been submitted.");
}

// Unhides the reset message by setting the visibility of the "resetMessage" element to visible
function formReset() {
    document.getElementById("resetMessage").style.visibility = "visible";
}
