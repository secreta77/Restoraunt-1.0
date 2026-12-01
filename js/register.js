document.getElementById('registerForm').addEventListener('submit', function (event) {
    event.preventDefault();


    const firstName = document.getElementById('firstName').value
    const lastName = document.getElementById('lastName').value
    const email = document.getElementById('email').value
    const password = document.getElementById('password').value


    fetch(`${API_BASE_URL}/api/auth/register`, {
        method: 'POST',
        headers: {
            'X-STEP-KEY': API_KEY,
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            firstName: firstName,
            lastName: lastName,
            email: email,
            password: password
        })
    })
        .then(function (response) {
            return response.json();
        })

        .then(function (result) {
            if (!result.data) {
                showToast('Registration failed', result.detail || 'Please check your details and try again.')
                return
            }

            window.location.href = './verify-email.html?email=' + encodeURIComponent(email);
        })
})


// პაროლისთვის 
document.getElementById('togglePassword').addEventListener('click', function () {
    const passwordInput = document.getElementById('password')

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text'
        this.classList.remove('fa-eye');
        this.classList.add('fa-eye-slash');

    } else {
        passwordInput.type = 'password';
        this.classList.remove('fa-eye-slash');
        this.classList.add('fa-eye');
    }
})