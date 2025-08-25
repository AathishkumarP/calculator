const result = document.getElementById("result");
const buttons = document.querySelectorAll(".btn");

let currentInput = "";

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const value = btn.textContent;

    if (btn.classList.contains("clear")) {
      currentInput = "";
      result.value = "";
    } else if (btn.classList.contains("equal")) {
      try {
        currentInput = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/");
        result.value = eval(currentInput) || "";
        currentInput = result.value;
      } catch {
        result.value = "Error";
        currentInput = "";
      }
    } else {
      currentInput += value;
      result.value = currentInput;
    }
  });
});
