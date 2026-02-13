

var name = prompt("ismingni kirit:").trim()
var age = +prompt("yoshingni kirit:").trim()
 
var a = "erkak"
var b = "ayol"
var c = "ha"
var d = "yo'q"

var gender = null 
var question = null
if (age >= 18 && age <= 28) {
 gender = prompt("jins:").trim()
} if (gender === a) {
 question = prompt("armiyaga borganmisiz?").trim()
}

if (age >= 18 && age <= 28 && gender === a && question === d) {
    console.log("armiyaga borishingiz kerak.");
} else if (age >= 18 && age <= 28 && gender === a && question === c) {
    console.log("armiyaga borgansiz qayta bora olmaysiz.");
} else if (age < 18 || age > 28) {
    console.log("yoshingiz mos emas bora olmaysiz.");
} else if (gender === b ) {
    console.log("ayollar armiyaga chaqirilmaydi.");
}