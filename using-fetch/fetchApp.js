const nameCharacter = document.getElementById("name");
const height = document.getElementById("height");
const gender = document.getElementById("gender");
const nameCharacter1 = document.getElementById("name2");
const height1 = document.getElementById("height2");
const gender1 = document.getElementById("gender2");

const loadStarWars = async () => {
  try {
    const res = await fetch("https://www.swapi.tech/api/people/1");
    const data = await res.json();
    nameCharacter.innerText = data.result.properties.name;
    height.innerText = data.result.properties.height;
    gender.innerText = data.result.properties.gender;

    const res2 = await fetch("https://www.swapi.tech/api/people/10");
    const data2 = await res2.json();
    nameCharacter1.innerText = data2.result.properties.name;
    height1.innerText = data2.result.properties.height;
    gender1.innerText = data2.result.properties.gender;
  } catch (e) {
    console.log(`Error: ${e}`);
  }
};
loadStarWars();