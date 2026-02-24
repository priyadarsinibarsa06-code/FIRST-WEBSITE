function validateLogin(){
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("error");

  if(user === "" || pass === ""){
    error.style.color = "red";
    error.innerText = "❌ All fields are required";
    return;
  }

  if(pass.length < 6){
    error.style.color = "red";
    error.innerText = "❌ Password must be at least 6 characters";
    return;
  }

  error.style.color = "lightgreen";
  error.innerText = "✅ Login Successful! Redirecting...";

  // 🔥 REDIRECT AFTER 1.5 SECONDS
  setTimeout(function(){
    window.location.href = "index.html";
  }, 1500);
}