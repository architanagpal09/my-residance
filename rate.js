//  Fetch data from localStorage
let pgList = JSON.parse(localStorage.getItem("myPG")) || [];
//  Get the dropdown element
const pgSelect = document.getElementById("pgSelect");
// Populate the dropdown
pgList.forEach(pg => {
  let option = document.createElement("option");
  option.value = pg.name;
  option.textContent = pg.name;
  pgSelect.appendChild(option);
});
document.getElementById("ratingForm").addEventListener("submit", function(e) {
        e.preventDefault();
        const selectedPGName = document.getElementById("pgSelect").value;
        const selectedRating = document.getElementById("starRating").value;
        let targetPG = pgList.find(pg => pg.name === selectedPGName);
        targetPG.ratings = selectedRating;
        localStorage.setItem("myPG", JSON.stringify(pgList));
             alert("rating registered successfully!");
             document.getElementById("ratingForm").reset();
           })
           