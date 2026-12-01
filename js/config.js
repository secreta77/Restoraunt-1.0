const API_BASE_URL = 'https://restaurantapi.stepacademy.ge';
const API_KEY = 'f887274c-e7f2-4235-924f-a98e24c2b577';
const ADMIN_EMAIL = 'giorgiqoqashvili422@gmail.com'
const CHAT_PROXY_URL = 'https://foodie-chat.secreta77.workers.dev'




function readResponse(response) {
    return response.text().then(function (text) {
        let result

        try {
            result = JSON.parse(text)
        } catch (err) {
            result = { detail: text }
        }

        return { ok: response.ok, status: response.status, result: result }
    })
}

function errorMessage(outcome) {
    const result = outcome.result || {}
    return result.detail
        || result.title
        || (result.error && result.error.message)
        || 'Request failed (' + outcome.status + ')'
}

function showToast(title, message) {
    const toast = document.createElement('div');
    toast.className = 'alert';
    toast.innerHTML = `
        <button class="alert-close" type="button" aria-label="Close">
            <i class="fa-solid fa-xmark"></i>
        </button>
        <div class="alert-title">${title}</div>
        <div class="alert-message">${message}</div>
    `;

    document.body.appendChild(toast);

    toast.querySelector('.alert-close').addEventListener('click', function () {
        toast.remove();
    });

    setTimeout(function () {
        toast.remove();
    }, 5000);
}

