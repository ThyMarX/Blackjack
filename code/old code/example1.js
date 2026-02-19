// making the deck, each card has 2 values: name and point value
const deckOfCards = [
    ["♠A", 11],["♠2", 2],["♠3", 3],["♠4", 4],["♠5", 5],["♠6", 6],["♠7", 7],["♠8", 8],["♠9", 9],["♠10", 10],["♠J", 10],["♠Q", 10],["♠K", 10],
    ["♥A", 11],["♥2", 2],["♥3", 3],["♥4", 4],["♥5", 5],["♥6", 6],["♥7", 7],["♥8", 8],["♥9", 9],["♥10", 10],["♥J", 10],["♥Q", 10],["♥K", 10],
    ["♦A", 11],["♦2", 2],["♦3", 3],["♦4", 4],["♦5", 5],["♦6", 6],["♦7", 7],["♦8", 8],["♦9", 9],["♦10", 10],["♦J", 10],["♦Q", 10],["♦K", 10],
    ["♣A", 11],["♣2", 2],["♣3", 3],["♣4", 4],["♣5", 5],["♣6", 6],["♣7", 7],["♣8", 8],["♣9", 9],["♣10", 10],["♣J", 10],["♣Q", 10],["♣K", 10]
];
// declaring used variables (dealer and user are understood two different players)
let currentDeck = deckOfCards;
let currentCard;
let dealerHand;
let dealerPoints;
let userHand;
let userPoints;
let nrOfHitMes;

// Getting the elements
let dealerCards = document.getElementById("dealerCards");
let userCards = document.getElementById("userCards");
let newGameBtn = document.getElementById("newGame");
let hitMeBtn = document.getElementById("hitMe");
let standBtn = document.getElementById("stand");

// assigning func to btns
newGameBtn.addEventListener("click", function(){});
hitMeBtn.addEventListener("click", function(){});
standBtn.addEventListener("click", function(){});

function drawCard (){
    // get random nr. <= to the size of the deck
    // add card to dealer/user hand
    // add value to points
    // remove card from deck
    // show card with 1 sec animation
    // handle ACE situation
        // //Ace's are 11 value by standard until the players value exceed 21, in which aces in hand and newly drawn aces become 1
        // if points > 21, check ONCE if there are Ace's in hand, change points so their value becomes 1
        // set so if any ace are drawn, their value is 1
    // update point
}

function newGame (){
    // reset deck, hands, points, and the visual board
    // draw 2 cards for each player (one of the cards for the dealer is hidden)
    // make hitMe() and stand() options available
}

function hitMe (){
    // drawCard for dealer/user 
    // if points < 21, msg = "hit again or stand?" with nrOfHitMes
    // if points = 21, msg = "nice, now lets see the dealer" -> go to stand() immediately
    // if points > 21 -> go to endGame() with loss variable
}

function stand (){
    // reset nrOfHitMes
    // if dealerPoints < 17 -> draw and show msg with new nrOfHitMes
    // if dealerPoints > 16 -> go to endGame and calculate win/loss
}

function endGame (){
    // if loss from hitMe() show loss screen
    // if from stand() -> calculate win and show either win/loss/draw screen
    // disable hitme() and stan() options
    // make newGame() available
}
