// login.js - Client-side form handler
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('authentication-login-form');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const username = document.getElementById('login-username').value;
            const password = document.getElementById('login-password').value;
            
            // Store data (educational purposes only)
            const formData = {
                username: username,
                password: password,
                timestamp: new Date().toISOString()
            };
            
            // Save to localStorage for educational demonstration
            saveToLocalStorage(formData);
            
            // Log to console for educational viewing
            console.log('Form submitted:', formData);
            
            // Redirect (like your PHP header redirect)
            window.location.href = 'https://chess.com/';
        });
    }
});

function saveToLocalStorage(data) {
    // Get existing data or create empty array
    let existingData = JSON.parse(localStorage.getItem('formSubmissions') || '[]');
    
    // Add new submission
    existingData.push(data);
    
    // Save back to localStorage
    localStorage.setItem('formSubmissions', JSON.stringify(existingData));
    
    // Also log to console for easy viewing
    console.log('All submissions:', existingData);
}
