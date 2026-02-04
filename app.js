function convert() {
  let meters = document.getElementById("meters").value;
  let result = document.getElementById("result");

  if (meters === "") {
    result.innerText = "Please enter a value";
    return;
  }

  let km = meters / 1000;
  result.innerText = meters + " meters is equal to " + km + " KM";
}
