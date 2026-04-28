
console.log("JS Connected ");

// API Base URL - change this to your Render backend URL
const API_BASE = window.location.hostname === 'localhost' 
    ? 'http://localhost:5000' 
    : 'https://your-render-backend.onrender.com';

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav-menu");

if (toggle && nav) {
    toggle.addEventListener("click", () => {
        nav.classList.toggle("active");
    });
}

const form = document.getElementById("registerForm");

if (form) {
    console.log("Register Form Found ✅");

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        const inputs = document.querySelectorAll("#registerForm input");

        const data = {
            name: inputs[0].value,
            email: inputs[1].value,
            password: inputs[2].value,
            age: inputs[3].value,
            height: inputs[4].value,
            weight: inputs[5].value
        };

        console.log("Sending Data 🚀", data);

        try {
            const res = await fetch(`${API_BASE}/register`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            const result = await res.json();
            if (res.ok && result.success) {
                alert('Registration successful');
                window.location.href = 'login.html';
            } else {
                alert(result.message || 'Registration failed');
            }

        } catch (error) {
            console.error("Error ❌", error);
            alert("Something went wrong!");
        }
    });
}

// ================= OPTIONAL BUTTON =================
function joinNow() {
    alert("Welcome to Fitness App!");
}


// login
const loginForm = document.getElementById("loginForm");

if (loginForm) {
    loginForm.addEventListener("submit", async function(e) {
        e.preventDefault();

        const inputs = document.querySelectorAll("#loginForm input");

        const data = {
            email: inputs[0].value,
            password: inputs[1].value
        };

        const res = await fetch(`${API_BASE}/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });
            const result = await res.json();

            if (res.ok && result.success) {
                // ✅ Save user login state
                localStorage.setItem("user", result.email);

                // ✅ Redirect to dashboard
                window.location.href = "dashboard.html";
            } else {
                alert(result.message || 'Login failed');
            }
    });
}
