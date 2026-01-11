// Write a program to check If a character is repeated more than once in the word, display the character and no. of times it is repeated. (Eg: hello => l - 2 times).

const str = "abhinav raj yadav";

const charCountMap = {};
countCharacter();


function countCharacter() {
    for (let i = 0; i < str.length; i++) {
        if (str.charAt(i) in charCountMap) {
            charCountMap[str.charAt(i)] = Number(charCountMap[str.charAt(i)]) + 1;
        } else {
            charCountMap[str.charAt(i)] = 1;
        }
    }

    for(const[key,value] of Object.entries(charCountMap))
    {
        console.log(`${key} - ${value}`);
    }
}
