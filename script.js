// Basic Login Validation Example
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorMsg = document.getElementById("errorMsg");

  // Simple validation
  if (email === "" || password === "") {
    errorMsg.textContent = "All fields are required!";
    return;
  }

  // Example of a hardcoded check (for demo purposes)
  if (email === "admin@example.com" && password === "12345") {
    errorMsg.style.color = "green";
    errorMsg.textContent = "Login Successful!";
    setTimeout(() => {
      alert("Welcome, Admin!");
      window.location.href = "dashboard.html"; // You can redirect here
    }, 1000);
  } else {
    errorMsg.textContent = "Invalid email or password!";
  }
});
