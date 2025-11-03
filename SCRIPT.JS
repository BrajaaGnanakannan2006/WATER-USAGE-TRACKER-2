 let total = 0;
const goal = 200;

function addUsage() {
  const input = document.getElementById("usageInput");
  const value = parseFloat(input.value);

  if (!isNaN(value) && value > 0) {
    total += value;
    updateDisplay(value);
    input.value = "";
  } else {
    alert("Please enter a valid number.");
  }
}

function updateDisplay(value) {
  document.getElementById("totalUsage").textContent = total;

  const percent = Math.min((total / goal) * 100, 100);
  document.getElementById("progressFill").style.width = percent + "%";

  const list = document.getElementById("usageList");
  const item = document.createElement("li");
  item.textContent = `+${value} L`;
  list.appendChild(item);
}