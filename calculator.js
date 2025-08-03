let display = document.getElementById("display");
let current = "";

function press(val) {
  if (display.value === "0") {
    current = val;
  } else {
    current += val;
  }
  display.value = current;
}

function calculate() {
  try {
    let result = eval(current);
    display.value = result;
    current = result.toString();
  } catch {
    display.value = "Error";
    current = "";
  }
}
