// Simulate fetching user data from an API
function fetchUserData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                "user": {
                    "id": "a1b2c3d4-e5f6-a7b8-c9d0-e1f2a3b4c5d6",
                    "first_name": "Tylor",
                    "last_name": "Johnson",
                    "email": "Tylorjohnson09@gmail.com",
                    "website": null,
                    "use_description": null,
                    "registration_source": "web_admin",
                    "throttle_by_ip": false,
                    "roles": [
                        "api-user"
                    ],
                    "enabled": true,
                    "api_key_preview": "tYLORJ",
                    "created_at": "2024-01-01T00:00:00Z",
                    "updated_at": "2024-01-01T00:00:00Z",
                }
            });
        }, 1000); // Simulate a 1-second delay
    });
}

function renderUserData(userInfo) {
    const userInfoContainer = document.getElementById('user-info');
    const userHTML = `
        <h2>User Information</h2>
        <p><strong>First Name:</strong> ${userInfo.user.first_name}</p>
        <p><strong>Last Name:</strong> ${userInfo.user.last_name}</p>
        <p><strong>Email:</strong> ${userInfo.user.email}</p>
    `;
    userInfoContainer.innerHTML = userHTML;

    const apiKeysContainer = document.getElementById('api-keys');
    const apiKeysHTML = `
        <h2>API Key Management</h2>
        <p><strong>API Key Preview:</strong> <span id="api-key-preview">${userInfo.user.api_key_preview}</span></p>
        <button id="generate-key-btn">Generate New Key</button>
    `;
    apiKeysContainer.innerHTML = apiKeysHTML;

    const generateKeyBtn = document.getElementById('generate-key-btn');
    const apiKeyPreview = document.getElementById('api-key-preview');

    generateKeyBtn.addEventListener('click', () => {
        // Simulate generating a new API key
        const newApiKey = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
        const newApiKeyPreview = newApiKey.substring(0, 6).toUpperCase();

        // Update the UI with the new API key preview
        apiKeyPreview.textContent = newApiKeyPreview;
    });
}

// Fetch user data and then render it
fetchUserData().then(userInfo => {
    renderUserData(userInfo);
});
