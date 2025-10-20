const addItemBtn = document.getElementById("addItemBtn");
const invoiceBody = document.getElementById("invoiceBody");
const grandTotalEl = document.getElementById("grandTotal");
const downloadBtn = document.getElementById("downloadBtn");
const clearBtn = document.getElementById("clearBtn");

let items = [];

addItemBtn.addEventListener("click", () => {
  const name = document.getElementById("itemName").value.trim();
  const qty = parseInt(document.getElementById("itemQty").value);
  const price = parseFloat(document.getElementById("itemPrice").value);

  if (!name || qty <= 0 || price <= 0) {
    alert("Please fill all fields correctly!");
    return;
  }

  const total = qty * price;
  items.push({ name, qty, price, total });

  renderTable();
  clearInputs();
});

function renderTable() {
  invoiceBody.innerHTML = "";
  let grandTotal = 0;

  items.forEach((item, index) => {
    grandTotal += item.total;
    const row = `
      <tr>
        <td>${item.name}</td>
        <td>${item.qty}</td>
        <td>$${item.price.toFixed(2)}</td>
        <td>$${item.total.toFixed(2)}</td>
        <td><button onclick="deleteItem(${index})">🗑️</button></td>
      </tr>`;
    invoiceBody.innerHTML += row;
  });

  grandTotalEl.textContent = `Grand Total: $${grandTotal.toFixed(2)}`;
}

function deleteItem(index) {
  items.splice(index, 1);
  renderTable();
}

function clearInputs() {
  document.getElementById("itemName").value = "";
  document.getElementById("itemQty").value = "";
  document.getElementById("itemPrice").value = "";
}

// 🧾 PDF Download
downloadBtn.addEventListener("click", async () => {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const clientName = document.getElementById("clientName").value || "Unknown Client";
  const invoiceNumber = document.getElementById("invoiceNumber").value || "0001";
  const invoiceDate = document.getElementById("invoiceDate").value || new Date().toLocaleDateString();

  doc.text(`Invoice #${invoiceNumber}`, 10, 10);
  doc.text(`Client: ${clientName}`, 10, 20);
  doc.text(`Date: ${invoiceDate}`, 10, 30);

  let y = 50;
  items.forEach((item, i) => {
    doc.text(`${i + 1}. ${item.name} (${item.qty} x $${item.price}) = $${item.total}`, 10, y);
    y += 10;
  });

  const grandTotal = items.reduce((sum, i) => sum + i.total, 0);
  doc.text(`Grand Total: $${grandTotal.toFixed(2)}`, 10, y + 10);

  doc.save(`Invoice_${invoiceNumber}.pdf`);
});

// 🧹 Clear All
clearBtn.addEventListener("click", () => {
  if (confirm("Are you sure you want to clear everything?")) {
    items = [];
    renderTable();
    document.querySelectorAll("input").forEach((input) => (input.value = ""));
  }
});
