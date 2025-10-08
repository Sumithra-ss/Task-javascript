document.addEventListener('DOMContentLoaded', () => {
    const registrationForm = document.getElementById('registrationForm');

    registrationForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Prevent default form submission

        const username = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('pw').value;

        // Create a user object
        const newUser = {
            username: username,
            email: email,
            password: password
        };

        // Retrieve existing users from local storage or initialize an empty array
        let users = JSON.parse(localStorage.getItem('registeredUsers')) || [];

        // Add the new user to the array
        users.push(newUser);

        // Store the updated users array in local storage
        localStorage.setItem('registeredUsers', JSON.stringify(users));

        alert('Registration successful!');
        registrationForm.reset(); // Clear the form fields
    });
    var modal = document.getElementById('id01');

// When the user clicks anywhere outside of the modal, close it
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

});