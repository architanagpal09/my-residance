const button = document.querySelector("#searchbutton");
button.addEventListener("click", function(e){
    const findaccomodation = {
        location : document.querySelector("#location").value,
        type : document.querySelector("#type").value,
    }
  let data =  localStorage.getItem("myPG");
  let pglist = JSON.parse(data);
  let filteredPGs = pglist.filter(pg => {
  const matchLocation = pg.location.toLowerCase().includes(findaccomodation.location.toLowerCase());
  const matchType = (findaccomodation.type === "all") || (pg.forWho.toLowerCase() === findaccomodation.type.toLowerCase());
  return matchLocation && matchType ;
});
   let resultcontainer = document.getElementById("results");
   resultcontainer.innerHTML = "";        
filteredPGs.forEach(pg => {
  let div1 = document.createElement("div");
div1.innerHTML = `
  <h3>${pg.type} (${pg.forWho})</h3>
  <p>Location: ${pg.location}</p>
  <p>Rent: ₹${pg.rent}</p>
  <p> Name: ${pg.name}</p> 
  <hr>
`;
resultcontainer.appendChild(div1);
});
console.log(filteredPGs);
})

