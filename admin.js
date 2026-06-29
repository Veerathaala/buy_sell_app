const form = document.getElementById("admin-form");
const productList = document.getElementById("productList");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("productName").value;
  const price = document.getElementById("productPrice").value;

  const li = document.createElement("li");
  li.textContent = `${name} - ₹${price}`;
  productList.appendChild(li);

  // Optionally store it in localStorage or send to a server
  form.reset();
});
