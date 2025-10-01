document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const logoutButton = document.getElementById('logout-button');
    const userInfo = document.getElementById('user-info');
    const loggedUser = localStorage.getItem('loggedUser');

    // Se l'utente è loggato, mostra il suo nome e nasconde i moduli di login/registrazione
    if (loggedUser) {
        userInfo.innerHTML = `<p>Benvenuto, <strong>${loggedUser}</strong>!</p>`;
        loginForm.style.display = 'none';
        registerForm.style.display = 'none';
        logoutButton.style.display = 'block';
    }

    // Gestisce la registrazione dell'utente
    registerForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('register-username').value;
        const password = document.getElementById('register-password').value;
        if (localStorage.getItem(username)) {
            alert('Questo nome utente è già registrato!');
        } else {
            localStorage.setItem(username, password);
            alert('Registrazione completata!');
        }
    });

    // Gestisce il login dell'utente
    loginForm.addEventListener('submit', function(event) {
        event.preventDefault();
        const username = document.getElementById('login-username').value;
        const password = document.getElementById('login-password').value;
        if (localStorage.getItem(username) === password) {
            localStorage.setItem('loggedUser', username);
            alert('Login effettuato con successo!');
            window.location.reload();
        } else {
            alert('Credenziali errate!');
        }
    });

    // Gestisce il logout dell'utente
    logoutButton.addEventListener('click', function() {
        localStorage.removeItem('loggedUser');
        window.location.reload();
    });
});
