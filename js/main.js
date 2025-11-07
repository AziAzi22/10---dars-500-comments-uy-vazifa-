const myContainer = document.createElement("div");
myContainer.classList.add("container");
document.body.appendChild(myContainer);

async function uyvazifa2() {
  const response = await fetch(`https://jsonplaceholder.typicode.com/comments`);
  const data = await response.json();
  data.forEach((x) => {
    const myCard = document.createElement("div");
    const myH2 = document.createElement("h2");
    const myH4 = document.createElement("h4");
    const myP = document.createElement("p");

    myCard.classList.add("card");
    myH2.textContent = x.id;
    myH4.textContent = x.name + "\n Email: " + x.email;
    myP.textContent = x.body;
    myCard.appendChild(myH2);
    myCard.appendChild(myH4);
    myCard.appendChild(myP);
    myContainer.appendChild(myCard);
  });
}
uyvazifa2();
