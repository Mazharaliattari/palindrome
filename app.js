
// var word = prompt("Enter a word:");

// var reversed = "";


// for (var i = word.length - 1; i >= 0; i--) {
//     reversed += word[i];

// }
// if (word === reversed) {
//     console.log("palindrome")
// } else {
//     console.log("Not palendrome")
// }

var word = prompt("Enter a word:");

var reverse = word.reverse()



if (word === reverse) {
    console.log("palindrome")
} else {
    console.log("Not palendrome")
}