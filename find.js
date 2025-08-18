const button = document.querySelector("#searchbutton");

button.addEventListener("click", async function (e) {
  e.preventDefault();

  const findaccomodation = {
    location: document.querySelector("#location").value,
    type: document.querySelector("#type").value,
  };

  try {
    // send search request to backend
    const response = await fetch("http://localhost:3000/find-pg", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(findaccomodation),
    });

    const filteredPGs = await response.json();

    let resultcontainer = document.getElementById("results");
    resultcontainer.innerHTML = "";

    if (filteredPGs.length === 0) {
      resultcontainer.innerHTML = "<p>No PGs found.</p>";
      return;
    }

    filteredPGs.forEach((pg) => {
      let div1 = document.createElement("div");
      div1.innerHTML = `
        <h3>${pg.type} (${pg.forWho})</h3>
        <p>Location: ${pg.location}</p>
        <p>Rent: ₹${pg.rent}</p>
        <p>Name: ${pg.name}</p>
        <hr>
      `;
      resultcontainer.appendChild(div1);
    });

    console.log(filteredPGs);
  } catch (err) {
    console.error("Error fetching PGs:", err);
    alert("Failed to fetch PGs");
  }
});
