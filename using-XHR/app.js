const nameCharacter = document.getElementById("name");
const height = document.getElementById("height");
const gender = document.getElementById("gender");

const req = new XMLHttpRequest();
req.onload = function () {
  console.log("success");
  const data = JSON.parse(this.responseText);
  console.log(data.name,data.height);
  nameCharacter.innerText = data.result.properties.name;
  height.innerText = data.result.properties.height;
  gender.innerText = data.result.properties.gender;
};
req.open("GET", "https://www.swapi.tech/api/people/1");
req.send();
