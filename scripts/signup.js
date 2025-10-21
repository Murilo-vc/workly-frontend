import { getApiUrl } from './config.js';

document.getElementById('signup-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  var name = document.getElementById('name').value;
  var username = document.getElementById('username').value;
  var password = document.getElementById('password').value;
  var email = document.getElementById('email').value;
  var phone = document.getElementById('phone').value;
  var experience = document.getElementById('experience').value;
  var education = document.getElementById('education').value;
  
  // Make a request to your sign up endpoint here
  // For example:
  const apiUrl = getApiUrl();
  fetch(apiUrl + '/users', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ name: name, username: username, password: password, email: email, phone: phone, experience: experience, education: education })
  })
  .then(response => response.json())
  .then(data => {
    if (data.success) {
      // Sign up successful, redirect to a new page or show a success message
    } else {
      // Sign up failed, show an error message
      alert(data.message);
    }
  })
  .catch(error => {
    console.log(error.message);
  });
});