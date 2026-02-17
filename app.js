
//without method//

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


//with method//

var word = prompt("Enter a word to check if it is a palindrome or not.");

var reverse = word.split('').reverse().join('')
console.log(reverse)



if (word === reverse) {
    console.log("This word " + word + " is palindrome")
} else {
    console.log("This word " + word + " is not palindrome")
}