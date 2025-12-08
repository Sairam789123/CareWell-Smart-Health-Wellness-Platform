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
function trackWellness() {
  var water = document.getElementById("water").checked;
  var exercise = document.getElementById("exercise").checked;
  var sleep = document.getElementById("sleep").checked;
  var message = document.getElementById("wellnessMessage");

  message.style.display = "block";

  if (water && exercise && sleep) {
    message.style.color = "#1b5e20";
    message.style.background = "#e8f5e9";
    message.innerText = "Great job! You are on track today.";
  } else {
    message.style.color = "#e65100";
    message.style.background = "#fff3e0";
    message.innerText = "Keep going! Try to complete all healthy activities.";
  }
}



