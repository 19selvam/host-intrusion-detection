const fileInput = document.getElementById("fileInput");
const textArea = document.getElementById("inputText");

// Load TXT file into textarea
fileInput.addEventListener("change", function () {
  const file = fileInput.files[0];

  if (file && file.type === "text/plain") {
    const reader = new FileReader();

    reader.onload = function (e) {
      textArea.value = e.target.result;
    };

    reader.readAsText(file);
  } else {
    alert("Please upload a valid .txt file");
  }
});

// Prediction function
function predict() {
  const text = document.getElementById("inputText").value;
  const model = document.getElementById("modelSelect").value;

  fetch("http://127.0.0.1:5000/predict", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text: text, model: model }),
  })
    .then((response) => response.json())
    .then((data) => {
      const resultDiv = document.getElementById("result");
      resultDiv.innerText = "Prediction: " + data.prediction;

      if (data.prediction === "Attack") {
        resultDiv.className = "attack";
      } else {
        resultDiv.className = "normal";
      }
    })
    .catch((error) => {
      console.error("Error:", error);
      alert("Backend error. Check console.");
    });
}
