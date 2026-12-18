//your JS code here. If required.
let firstName = document.getElementById("firstName");
let lastName = document.getElementById("lastName");
let phone = document.getElementById("phone");
let email = document.getElementById("email");
function submitForm(){
	alert(`${firstName.value}, ${lastName.value}, ${phone.value}, and ${email.value}`)
}