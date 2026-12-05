let total = 0;

function addItemToOrder(name, price) {
  total += price;
  console.log(total, name, price);

  const totalPriceElement = document.getElementById("totalPrice");
  totalPriceElement.textContent = `${total} euro`;

  const orderitemElement = document.createElement("p");
  orderitemElement.innerHTML = `<div class='orderItem'><span>${name}: </span><span>${price} euro</span></div>`;
  document.querySelector(".order").appendChild(orderitemElement);
}
function resetOrder() {
  total = 0;
  document.getElementById("totalPrice").textContent = `${total} euro`;
  document.querySelector(".order").innerHTML = `<h1>Bestellung</h1>`;
  alert("Bestellung wurde zurückgesetzt.");
}
function checkout() {
  if (total > 0) {
    alert(
      `Vielen Dank für Ihre vor Ort Bestellung! Gesamtbetrag: ${total} Euro`,
    );
    zuruecksetzen();
  }
}

function liefern() {
  if (total > 0) {
    alert(
      `Vielen Dank für Ihre Bestellung! Gesamtbetrag: ${total} Euro. Ihre Bestellung wird geliefert.`,
    );
    zuruecksetzen();
  }
}

function zuruecksetzen() {
  total = 0;
  document.getElementById("totalPrice").textContent = `${total} euro`;
  document.querySelector(".order").innerHTML = `<h1>Bestellung</h1>`;
}
