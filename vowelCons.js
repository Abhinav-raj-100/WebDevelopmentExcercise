const SampleArray = ["Apple", "Orange", "Mango", "Banana","Sandli","Abhinav"];

const tbody = document.querySelector("#VowelTable tbody");

function addRow() {
  const vowels = [];
  const consonants = [];

  for (let item of SampleArray) {
    if (isVowel(item[0].toLowerCase())) {
      vowels.push(item);
    } else {
      consonants.push(item);
    }
  }

  const maxLength = Math.max(vowels.length, consonants.length);

  for (let i = 0; i < maxLength; i++) {
    const row = document.createElement("tr");

    const vowelTd = document.createElement("td");

    vowelTd.textContent = vowels[i] || "";

    const consonantsTd = document.createElement("td");
    consonantsTd.textContent = consonants[i] || "";

    row.appendChild(vowelTd);
    row.appendChild(consonantsTd);
    tbody.appendChild(row);
  }
}

function isVowel(char) {
  if (
    char === "a" ||
    char === "e" ||
    char === "i" ||
    char === "o" ||
    char === "u"
  ) {
    return true;
  } else {
    return false;
  }
}

addRow();
