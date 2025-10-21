import { getApiUrl } from './config.js';
import { decodeJwt } from './token-utils.js';

if(!sessionStorage.getItem("ip") || !sessionStorage.getItem("port")){
    location.replace("../index.html");
}

if(!localStorage.getItem("token") && !sessionStorage.getItem("token")){
    location.replace("./login.html");
}

document.getElementById('read-btn').addEventListener('click', function(event) {
  event.preventDefault();

  const token = sessionStorage.getItem('token');
  const userId = decodeJwt(token).sub;

  const apiUrl = getApiUrl();
  fetch(apiUrl + '/users/' + userId, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    }
  })
  .then(response => {
    let status = response.status;

    if (status === 200) {
      return response.json();
    }

    if (status === 401) {
      alert("Token invalido");
      window.location.href = './../login.html';
    }

    if (status === 403) {
      alert("Acesso negado!");
    }

    if (status === 404) {
      alert("Usuário nao encontrado!");
    }
  })
  .then(data => {
    var userDetails = data;
    document.getElementById('name').value = userDetails.name;
    document.getElementById('username').value = userDetails.username;
    document.getElementById('email').value = userDetails.email;
    document.getElementById('phone').value = userDetails.phone;
    document.getElementById('experience').value = userDetails.experience;
    document.getElementById('education').value = userDetails.education;
  })
  .catch(error => {
    alert(error.body.json().message);
  });
});

document.getElementById('edit-btn').addEventListener('click', function(event) {
  event.preventDefault();
  
  // Enable editing of form fields
  var fields = document.querySelectorAll('#user-details-form input');
  fields.forEach(function(field) {
    field.removeAttribute('readonly');
  });
  
  // Hide original buttons and show save button
  var originalButtons = document.querySelectorAll('.buttons button');
  originalButtons.forEach(function(button) {
    button.style.display = 'none';
  });
  
  var saveButton = document.createElement('button');
  saveButton.id = 'save-btn';
  saveButton.textContent = 'Salvar alterações';
  saveButton.addEventListener('click', function(event) {
    event.preventDefault();

    const token = sessionStorage.getItem('token');
    const userId = decodeJwt(token).sub;
    
    // Make a request to update the user details
    var userDetails = {
      name: document.getElementById('name').value,
      username: document.getElementById('username').value,
      email: document.getElementById('email').value,
      phone: document.getElementById('phone').value,
      experience: document.getElementById('experience').value,
      education: document.getElementById('education').value
    };
    
    const apiUrl = getApiUrl();
    fetch(apiUrl + '/users/' + userId, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + token
      },
      body: JSON.stringify(userDetails)
    })
    .then(response => {
    let status = response.status;

    if (status === 200) {
      return response.json();
    }

    if (status === 401) {
      alert("Token invalido");
      window.location.href = './../login.html';
    }

    if (status === 403) {
      alert("Acesso negado!");
    }

    if (status === 404) {
      alert("Usuário nao encontrado!");
    }

    if (status === 404) {
      var details = data.details;
      var errorDetails = '';
      details.forEach(function(detail) {
        errorDetails += detail.field + ': ' + detail.error + '\n';
      });
      alert('Erros:\n' + errorDetails);
      }
  })
    .then(data => {
      if (data.success) {
        // User details updated successfully
        window.location.href = './../login.html';
      } else {
        alert(data.message);
      }
    })
    .catch(error => {
      alert(error.body.json().message);
    });
  });
  
  var buttonsDiv = document.querySelector('.buttons');
  buttonsDiv.appendChild(saveButton);
});

document.getElementById('delete-btn').addEventListener('click', function(event) {
  event.preventDefault();
  
  const token = sessionStorage.getItem('token');
  const userId = decodeJwt(token).sub;

  // Make a request to delete the user account
  const apiUrl = getApiUrl();
  fetch(apiUrl + '/users/' + userId, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token
    }
  })
  .then(response => {
    let status = response.status;

    if (status === 200) {
      window.location.href = './login.html';
    }

    if (status === 401) {
      alert("Token invalido");
      window.location.href = './../login.html';
    }

    if (status === 403) {
      alert("Acesso negado!");
    }

    if (status === 404) {
      alert("Usuário nao encontrado!");
    }

    alert(response.body.json().message);
  })
  .catch(error => {
    alert(error.body.json().message);
  });
});