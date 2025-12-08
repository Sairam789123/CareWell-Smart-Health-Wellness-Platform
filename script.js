function validateForm() {
  var email = document.getElementById("email").value;
  var message = document.getElementById("message");

  if (!email.includes("@")) {
    message.style.color = "red";
    message.innerText = "Please enter a valid email address.";
    return false;
  }

  message.innerText = "Thank you! We will contact you soon.";
  message.style.color = "green";
  return false;
}


