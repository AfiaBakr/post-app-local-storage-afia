function logIn() {
  var userName = document.getElementById("name").value;
   
    
  localStorage.setItem("name", userName); // Store name temporarily
  window.location.href = "dashboard.html"; // Go to dashboard
}
