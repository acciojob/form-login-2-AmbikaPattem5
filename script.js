//your JS code here. If required.
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let phone = document.getElementById("phone");
let email = document.getElementById("email");
function submitForm(){
	alert(`First Name: ${firstName.value} Last Name: ${lastName.value} Phone Number: ${phone.value} Email ID: ${email.value}`)
}