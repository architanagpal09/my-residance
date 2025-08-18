document.getElementById("pgForm").addEventListener("submit", async function (e) {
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
    try {
    const response = await fetch("http://localhost:3000/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newAccommodation),
    });

    const result = await response.text();
    alert(result); // will show "✅ Data received at backend"
    document.getElementById("pgForm").reset();
  } catch (err) {
    console.error("Error:", err);
    alert("❌ Failed to send data to backend");
  }
  alert("Accommodation registered successfully!");
});
