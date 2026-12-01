//Accesssing object using dot.notation//

const character={
    "name":"Allan Wambua",
    "age":49,
    "occupation":"Journalist",
    "isFunny": false,
}
console.log(`My name is ${character.name}`);
console.log(`I am ${character.age} years old`);
console.log(`I am a ${character.occupation} by profession`);
console.log(`I find joy in writing interesting stories that impact the world. I enjoy being an agent of change.Join me in my journalism world.`);

//Accessing object property using square brackets//
console.log (character["name"]);
console.log(character["age"]);
console.log(character["occupation"]);

//Modifying elements property//
character.name="Allan Kamau Wambua"
console.log(character.name);

const characterTwo={
    "name":"Ann Gathara",
    "age":60,
    "occupation":"Tutor",
    "placeofwork":"Kenyatta University",
}
console.log(`My name is ${characterTwo.name}`);
console.log(`I am ${characterTwo.age} years old`);
console.log(`I am a ${characterTwo.occupation} by profession`);
characterTwo.name="Ann Njoki Gathara";
console.log(characterTwo.name);
//Adding new property to an object//
characterTwo["placeofWork"]="Kenyatta University";
console.log(characterTwo.placeofWork);
//Deleting properties from an object//
delete character.age;//dot.method
console.log(character);
delete character.occupation;
console.log(character);
delete character["isFunny"];
console.log(character);






