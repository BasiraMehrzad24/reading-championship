// step 1
// competitors


const competitors = [
  {
    name: "Basira",
    books: ["Book A", "Book B", "Book C"],
    totalPages: [200, 150, 250],
    pagesRead: [200, 120, 220]
  },
  {
    name: "Mahmmood",
    books: ["Book D", "Book E"],
    totalPages: [300, 200],
    pagesRead: [300, 180]
  },
  {
    name: "Ahmad",
    books: ["Book F", "Book G", "Book H"],
    totalPages: [100, 120, 180],
    pagesRead: [80, 100, 150]
  },
  {
    name: "Ali",
    books: ["Book I", "Book J"],
    totalPages: [220, 140],
    pagesRead: [200, 100]
  }
];

// Intro Messages
console.log(" Welcome to the Reading Championship!\n");

competitors.forEach(c => {
  console.log(` ${c.name} is competing with ${c.books.length} books.`);
});




// step 2


function calculateProgress(pagesRead, totalPages) {
  return (pagesRead / totalPages) * 100;
}

function calculateTotalPagesRead(pagesReadArray) {
  let total = 0;
  for (let pages of pagesReadArray) {
    total += pages;
  }
  return total;
}

function calculateCompletionRate(pagesReadArray, totalPagesArray) {
  let totalPercentage = 0;

  for (let i = 0; i < pagesReadArray.length; i++) {
    totalPercentage += calculateProgress(pagesReadArray[i], totalPagesArray[i]);
  }

  return totalPercentage / pagesReadArray.length;
}

function awardPoints(totalPages, completionRate) {
  return Math.round(totalPages + (completionRate * 2));
}





// step 3


console.log("\n Competition Results:\n");

let scores = [];

for (let competitor of competitors) {

  const totalPagesRead = calculateTotalPagesRead(competitor.pagesRead);
  const completionRate = calculateCompletionRate(
    competitor.pagesRead,
    competitor.totalPages
  );

  const score = awardPoints(totalPagesRead, completionRate);

  // Title Assignment
  let title = "";
  if (totalPagesRead >= 400) {
    title = "Reading Star ";
  } else if (totalPagesRead >= 250) {
    title = "Dedicated Reader ";
  } else {
    title = "Rising Reader";
  }

  console.log(
    `${competitor.name}: ${totalPagesRead} pages read, ` +
    `${completionRate.toFixed(2)}% avg completion, ` +
    `Score: ${score} → ${title}`
  );

  scores.push({
    name: competitor.name,
    score: score
  });
}





// step 4

let winner = scores[0];

for (let i = 1; i < scores.length; i++) {
  if (scores[i].score > winner.score) {
    winner = scores[i];
  }
}

console.log(
  `\n Champion of the Reading Championship: ${winner.name} with ${winner.score} points!`
);