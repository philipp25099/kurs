let total = 0;

function addItemToOrder(name, price) {
  total += price;
  console.log(total, name, price);

  const totalPriceElement = document.getElementById("totalPrice");
  totalPriceElement.textContent = `${Math.trunc(total * 100) / 100}  €`;

  const orderitemElement = document.createElement("p");
  orderitemElement.innerHTML = `<div class='orderItem'><span id='deleteItem' onclick='deleteItem(this)'>&times;</span><span >${name}: </span><span id='Orderprice'>${price} &euro; </span></div>`;
  document.querySelector(".order").appendChild(orderitemElement);
}
function resetOrder() {
  if (total >= 1) {
    alert("Bestellung wurde zurückgesetzt.");
    zuruecksetzen();
  } else if (total === 0) {
    alert("Sie haben keine Artikel in Ihrer Bestellung.");
  }
}
function checkout() {
  if (total > 0) {
    alert(
      `Vielen Dank für Ihre vor Ort Bestellung! Gesamtbetrag: ${total} Euro`,
    );
    zuruecksetzen();
  } else if (total === 0) {
    alert("Sie haben keine Artikel in Ihrer Bestellung.");
  }
}

function liefern() {
  if (total < 20) {
    alert("Der Mindestbestellwert für Lieferung beträgt 20 Euro.");
    zuruecksetzen();
  } else {
    addItemToOrder("Lieferung", 5);
    alert(
      `Vielen Dank für Ihre Bestellung! Gesamtbetrag: ${Math.trunc(total * 100) / 100} Euro Lieferung wurde aufgegeben.`,
    );
    zuruecksetzen();
  }
}

function zuruecksetzen() {
  total = 0;
  document.getElementById("totalPrice").textContent = `${total} euro`;
  document.querySelector(".order").innerHTML = `<h1>Bestellung</h1>`;
}

function deleteItem(element) {
  const orderItem = element.parentElement;
  const priceElement = orderItem.querySelector("#Orderprice");
  const priceText = priceElement.textContent;
  const price = parseFloat(priceText.replace(" Euro", ""));
  total -= price;
  document.getElementById("totalPrice").textContent =
    `${Math.trunc(total * 100) / 100} Euro`;
  orderItem.remove();
}
