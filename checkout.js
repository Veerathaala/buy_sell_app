document.querySelector("form").addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Order placed successfully!");
    window.location.href = "index.html";
  });
  