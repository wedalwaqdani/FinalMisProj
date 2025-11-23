let cart = JSON.parse(localStorage.getItem("cart") || "[]");

let subtotal = 0;
cart.forEach(p => subtotal += p.price);

let vat = subtotal * 0.15;
let total = subtotal + vat;

document.getElementById("sub").innerText = "Subtotal: " + subtotal + " SAR";
document.getElementById("vat").innerText = "VAT (15%): " + vat.toFixed(2) + " SAR";
document.getElementById("total").innerText = "Total: " + total.toFixed(2) + " SAR";

function placeOrder() {

  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let email = document.getElementById("email").value;
  let payment = document.getElementById("payment").value;

  // ❗❗ هنا أصلحت الخطأ — شلت address
  if (name === "" || phone === "" || email === "") {
    alert("Please fill all fields.");
    return;
  }

  // Save order info
  localStorage.setItem("orderInfo", JSON.stringify({
    name,
    phone,
    email,
    payment,
    subtotal,
    vat,
    total
  }));

  // تحويل الصفحة
  window.location.href = "OrderSuccess.html";
}

function toggleCardForm() {
  let payment = document.getElementById("payment").value;
  let form = document.getElementById("cardForm");

  if (payment === "Visa" || payment === "Credit Card" || payment === "Mada") {
    form.style.display = "block";
  } else {
    form.style.display = "none";
  }
}
