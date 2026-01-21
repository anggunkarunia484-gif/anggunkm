function logInput() {
  const input = document.getElementById("nameInput").value;
  console.log("User input:", input); // Output menggunakan console.log
}

function generateCoolName() {
  const input = document.getElementById("nameInput").value;
  if (input.trim() === "") {
    alert("Please enter your name first!"); // Output menggunakan alert
    return;
  }
  const coolPrefixes = [
    "Epic",
    "Mighty",
    "Shadow",
    "Cyber",
    "Galactic",
    "Ninja",
  ];
  const coolSuffixes = [
    "Master",
    "Warrior",
    "Legend",
    "Hacker",
    "Overlord",
    "Phantom",
  ];
  const prefix = coolPrefixes[Math.floor(Math.random() * coolPrefixes.length)];
  const suffix = coolSuffixes[Math.floor(Math.random() * coolSuffixes.length)];
  const coolName = `${prefix} ${input} the ${suffix}`;
  alert(`Your cool name is: ${coolName}! Feel the power!`); // Output menggunakan alert
}
