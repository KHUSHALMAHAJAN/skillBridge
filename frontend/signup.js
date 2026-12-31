const signupForm = document.getElementById('signupForm')

signupForm.addEventListener('submit', async (event) => {

    event.preventDefault()

    const username = document.getElementById('username').value
    const email = document.getElementById('email').value
    const role = document.getElementById('role').value
    const password = document.getElementById('password').value

    try {

        const response = await fetch('http://localhost:3000/api/student/register', {
            method: 'POST',

            headers: {
                'Content-Type': 'application/json'
            },

            body: JSON.stringify({
                username,
                email,
                role,
                password
            })
        })

        const data = await response.json()

        if (response.ok) {
            message.innerText = data.message

            window.location.href = 'student-dashbord.html'
        } else {
            message.innerText = data.message || "Registration failed"
        }

    } catch (error) {

        document.getElementById('message').innerText = "Something went wrong"

        console.log(error)

    }

})