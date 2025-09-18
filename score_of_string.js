
// You are given a string s. The score of a string is defined as the sum of the absolute difference between the ASCII values of adjacent characters.

// Return the score of s.

// Ref :- https://neetcode.io/problems/score-of-a-string?list=neetcode250


function scoreOfString(str) {
    let score = 0;
    for (let i = 0; i < str.length - 1; i++) {
        score += Math.abs(str[i + 1].charCodeAt() - str[i].charCodeAt())
    }
}
scoreOfString('code');