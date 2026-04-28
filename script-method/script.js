// uppercase
let name = "tayyaba";
let result = name.toUpperCase();

console.log(result);

let city = "faisalabad";
let city1 = city.toUpperCase()
console.log(city1);


// lowercase
let email = "Tayyaba@GMAIL.COM";
let result1 = email.toLowerCase();

console.log(result1);

let country = "PAKISTAN";
let country1 = country.toLowerCase()
console.log(country1);


// trim
let username = "   tayyaba   ";
let cleanName = username.trim();

console.log(cleanName);

let city00 = "  faisalabad  ";
let city01 = city00.trim()
console.log(city01);

// slice
let message = "JavaScript";
let part = message.slice(0, 4);

console.log(part);


let message0 = "JavaScript";
let part0 = message.slice(4, 10);

console.log(part0);

// substring() → does NOT support negative values
let text = "JavaScript";
let results = text.substring(0, 4);

console.log(results);


// replace
let msg = "My city is beautiful";
let rsult = msg.replace("My city is beautiful", "My country is beautiful");

console.log(rsult);



// includes
let sentence = "JavaScript is amazing";
let text1 = sentence.includes("amazing");

console.log(text1);



// indexof
let text2 = "I love pakistan";
let position = text2.indexOf("pakistan");

console.log(position);



// split
let text3 = "I love JavaScript";
let seperate = text3.split(",")
console.log(seperate);


// concat
let firstname = "Tayyaba"
let lastname = "Masood"
let fullname = firstname.concat(" " , lastname)
console.log(fullname);