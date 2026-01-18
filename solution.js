// Caesar Cipher - Encrypting "BRUTUS"

// Given code
const friend = "BRUTUS";
const shiftValue = 3;

// Step 1: Latin alphabet
const alphabet = "abcdefghijklmnopqrstuvwxyz";

// Step 2: Encrypt each letter using a loop
let encryptedName = "";

for (let i = 0; i < friend.length; i++) {
  const currentLetter = friend[i];
  const currentIndex = alphabet.indexOf(currentLetter.toLowerCase());
  const newIndex = (currentIndex + shiftValue) % alphabet.length;
  encryptedName += alphabet[newIndex].toUpperCase();
}

// Output the result
console.log("Original name:", friend);
console.log("Encrypted name:", encryptedName);

/* 
Question 1 🤔
Using a loop provides automation, enabling us to process each letter of the name consecutively without redundant code. 
It ensures consistent encryption and can easily adapt to names of any length.

Question 2 🤔
The modulus operator, % alphabet.length, ensures that if the sum of the current index and the shift value surpasses the alphabet's length, it wraps around to the start. 
Thus, after "z", we return to "a", guaranteeing continuous encryption.
*/
