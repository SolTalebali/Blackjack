const prompt = require('prompt-sync')({sigint: true});

let winner;

const cards = [
  {rank: '2', value: 2}, 
  {rank: '3', value: 3}, 
  {rank: '4', value: 4}, 
  {rank: '5', value: 5}, 
  {rank: '6', value: 6}, 
  {rank: '7', value: 7},
  {rank: '8', value: 8}, 
  {rank: '9', value: 9}, 
  {rank: '10', value: 10},
  {rank: 'J', value: 10}, 
  {rank: 'Q', value: 10},
  {rank: 'K', value: 10}, 
  {rank: 'A', value: 11}
];

let playerHand = [];
let dealerHand = [];

playerHand.push(drawCard());
playerHand.push(drawCard());
dealerHand.push(drawCard());
dealerHand.push(drawCard());

let playerValue = calculateHandValue(playerHand);
let dealerValue = calculateHandValue(dealerHand);

console.log(`Your score: ${playerValue}`);
displayHand(playerHand);


displayDealerHand(dealerHand, true);
console.log("");

function drawCard() {
  return cards[Math.floor(Math.random() * cards.length)];
}

function calculateHandValue(hand) {
  let totalHandValue = 0;
  let aceCount = 0;
  for (let card of hand) {
    totalHandValue += card.value;

    if (card.rank === 'A') {
      aceCount++;
    }
  }

  for(aceCount; aceCount > 0; aceCount--) {
    if (totalHandValue > 21 && aceCount > 0) {
      totalHandValue -= 10;
    }
  }
  return totalHandValue;
}

function displayHand (hand) {
  let stringToPrint = "Your hand: ";
  for (let card of hand) {
    stringToPrint += `'${card.rank}' `;
  }
  console.log(stringToPrint);
}

function displayDealerHand (hand, firstCardOnly) {
  if (firstCardOnly === true) {
    console.log(`Dealer hand: '${hand[0].rank}' '?'`); 
  } else if (firstCardOnly == false) {
      let stringToPrint = "Dealer's hand: ";
      for (let card of hand) {
        stringToPrint += `'${card.rank}' `;
      }
      console.log(stringToPrint);
  }
}

while (playerValue < 21) {
  const action = prompt('Do you want to (h)it or (s)tand? ');

  if (action === 'h') {
    playerHand.push(drawCard());
    playerValue = calculateHandValue(playerHand);
    console.log(`Your score: ${playerValue}`);
    displayHand(playerHand);
    console.log("");
  } else if (action === 's') {
    break;
  } else {
    console.error("Error: please enter a valid input");
  }
}

console.log(`Final score: ${playerValue}`);
console.log("");

if (playerValue > 21) {
  console.log("Dealer wins!"); 
  
} else if (dealerValue >= 17) {
  displayDealerHand(dealerHand, false);
  console.log(`Dealer score: ${dealerValue}`);

  if (dealerValue > 21) {
    console.log("Player wins!");
    winner = "Player";
  } else if (playerValue > dealerValue) {
    console.log("Player wins!");
    winner = "Player";
  } else if (dealerValue > playerValue) {
    console.log("Dealer wins!");
    winner = "Dealer"; 
  } else if (dealerValue == playerValue) {
    console.log("It's a tie!");
    winner = "Tie";
  }

} else {
  while (dealerValue < 17) {
    dealerHand.push(drawCard());
    dealerValue = calculateHandValue(dealerHand);
    displayDealerHand(dealerHand, false);
    console.log(`Dealer score: ${dealerValue}`);
    console.log("");
  }

  if (dealerValue > 21) {
    console.log("Player wins!");
    winner = "Player";
  } else if (playerValue > dealerValue) {
    console.log("Player wins!");
    winner = "Player";
  } else if (dealerValue > playerValue) {
    console.log("Dealer wins!");
    winner = "Dealer"; 
  } else if (dealerValue == playerValue) {
    console.log("It's a tie!");
    winner = "Tie";
  }
}
