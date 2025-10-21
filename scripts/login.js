import { getApiUrl } from './config.js';

document.getElementById('login-form').addEventListener('submit', function(event) {
  event.preventDefault();
  
  var username = document.getElementById('username').value;
  var password = document.getElementById('password').value;
  
  // Make a request to your login endpoint here
  // For example:
  const apiUrl = getApiUrl();
  fetch(apiUrl + '/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ username: username, password: password })
  })
  .then(response => {
    let status = response.status;

    if (status === 200) {
      return response.json();
    }

    if (status === 401) {
      alert("Informações invalidas");
      // window.location.href = './../login.html';
    }
  })
  .then(data => {
    // Login successful, redirect to a new page or show a success message
    let token = data.token;
    sessionStorage.setItem('token', token);
    window.location.href = './user-details.html';
  })
  .catch(error => {
    alert(error.body.json().message);
  });
});