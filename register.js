document.getElementById("pgForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const newAccommodation = {
    name: document.querySelector("#pgName").value,
    type: document.querySelector("#accomodationType").value,
    forWho: document.querySelector("#Forwho").value,
    rent: document.querySelector("#rent").value,
    location: document.querySelector("#location").value,
    ratings : [],
  };

  if (newAccommodation.rent === "" || newAccommodation.location === "") {
    alert("These sections are mandatory!");
    return;
  }
  let pgList = JSON.parse(localStorage.getItem("myPG")) || [];
  pgList.push(newAccommodation);
  localStorage.setItem("myPG", JSON.stringify(pgList));
  alert("Accommodation registered successfully!");
  document.getElementById("pgForm").reset();
});
