// declaring used variables (dealer and user are understood two different players)
let currentDeck = [];
let currentCard;
let dealerHand = [];    // Stores the cards for ace check (and so the dealer can reveal his cards)
let dealerPoints = 0;
let dealerAceCheck = 0;
let userHand = [];
let userPoints = 0;
let userAceCheck = 0

// Getting the elements
let dealerCards = document.getElementById("dealerCards");
let userCards = document.getElementById("userCards");
let dealerPointsHtml = document.getElementById("dealerPoints");
let userPointsHtml = document.getElementById("userPoints");
let newGameBtn = document.getElementById("newGame");
let hitMeBtn = document.getElementById("hitMe");
let standBtn = document.getElementById("stand");
let msg = document.getElementById("msg");
let aceMsg = document.getElementById("aceMsg");

function drawCard (player, dealerCon){
    let currentCardNr = Math.floor(Math.random() * currentDeck.length); // get random nr. <= to the size of the deck, and get that card
    currentCard = currentDeck[currentCardNr];   // --replace currentCardNr with "11" for User ace testing--
    if (player === 1){  // Player 1 is the Dealer
        dealerHand.push(currentCard)
        if (dealerAceCheck == 1 && currentCard[0].includes("A")) {  // If ace check has been set, see all future aces as having "1" value
            currentCard[1] - 10;
        }
        dealerPoints = dealerPoints + currentCard[1];   // Update the players points based on the drawn card"
        if (dealerAceCheck == 0 && dealerPoints > 21) { // When the player first gets above 21 points, check for Aces, and adjust the players value"
            dealerAceCheck = 1;
            dealerHand.forEach(element => {
                if (element[0].includes("A")) {
                    dealerPoints -= 10;
                    aceMsg.innerText = `Aces now has the value of "1" for the User`;
                }
            });
        }
        if (dealerCon === 1){   // The first time the dealer gets a card
            dealerCards.innerHTML += `<p class="card" style="background: grey;""></p>`; // Hides the first card
            dealerPointsHtml.innerText = "?";   // Technically not needed, but eh
        } else if (dealerCon === 2 ) {  // The second time the dealer gets a card
            dealerCards.innerHTML += `<p class="card" style="color: `+currentCard[2]+`">`+currentCard[0]+`</p>`;
            dealerPointsHtml.innerText = "?";   // Hides the score
        } else {    // The other times the dealer draws a card
            dealerCards.innerHTML += `<p class="card" style="color: `+currentCard[2]+`">`+currentCard[0]+`</p>`;
            dealerPointsHtml.innerText = dealerPoints;
        }
    } else if (player === 2) {  // Player 2 is the User
        userHand.push(currentCard[0])
        if (userAceCheck == 1 && currentCard[0].includes("A")) {
            currentCard[1] - 10;
        }
        userPoints = userPoints + currentCard[1];
        if (userAceCheck == 0 && userPoints > 21) {
            userAceCheck = 1;
            userHand.forEach(element => {
                if (element.includes("A")) {
                    userPoints -= 10;
                    aceMsg.innerText = `Aces now has the value of "1" for the User`;
                }
            });
        }
        userCards.innerHTML += `<p class="card" style="color: `+currentCard[2]+`">`+currentCard[0]+`</p>`;
        userPointsHtml.innerText = userPoints;
    }
    currentDeck.splice(currentCardNr, 1);  // --replace currentCardNr with "11" for User ace testing-
}

function newGame (){    // reset deck, hands, points, and the visual board
    currentDeck = [
        ["♠A", 11, "black"],["♠2", 2, "black"],["♠3", 3, "black"],["♠4", 4, "black"],["♠5", 5, "black"],["♠6", 6, "black"],["♠7", 7, "black"],["♠8", 8, "black"],["♠9", 9, "black"],["♠10", 10, "black"],["♠J", 10, "black"],["♠Q", 10, "black"],["♠K", 10, "black"],
        ["♣A", 11, "black"],["♣2", 2, "black"],["♣3", 3, "black"],["♣4", 4, "black"],["♣5", 5, "black"],["♣6", 6, "black"],["♣7", 7, "black"],["♣8", 8, "black"],["♣9", 9, "black"],["♣10", 10, "black"],["♣J", 10, "black"],["♣Q", 10, "black"],["♣K", 10, "black"],
        ["♥A", 11, "red"],["♥2", 2, "red"],["♥3", 3, "red"],["♥4", 4, "red"],["♥5", 5, "red"],["♥6", 6, "red"],["♥7", 7, "red"],["♥8", 8, "red"],["♥9", 9, "red"],["♥10", 10, "red"],["♥J", 10, "red"],["♥Q", 10, "red"],["♥K", 10, "red"],
        ["♦A", 11, "red"],["♦2", 2, "red"],["♦3", 3, "red"],["♦4", 4, "red"],["♦5", 5, "red"],["♦6", 6, "red"],["♦7", 7, "red"],["♦8", 8, "red"],["♦9", 9, "red"],["♦10", 10, "red"],["♦J", 10, "red"],["♦Q", 10, "red"],["♦K", 10, "red"]
    ];
    dealerHand = [];
    dealerPoints = 0;
    dealerAceCheck = 0;
    userHand = [];
    userPoints = 0;
    userAceCheck = 0;
    dealerCards.innerHTML = "";
    userCards.innerHTML = "";
    dealerPointsHtml.innerText = "0";
    userPointsHtml.innerText = "0";
    hitMeBtn.disabled = false;
    standBtn.disabled = false;
    drawCard(1, 1);
    drawCard(1, 2);
    drawCard(2);
    drawCard(2);
    msg.innerText = "New game started :)";
    aceMsg.innerText = `Aces has the value of "11" for both players, until that player hits above 21 points.`;
}

function hitMe (){
    drawCard(2);     // drawCard for user 
    if (userPoints < 21) {
        msg.innerText = "Hit or stand?"
    } else if (userPoints == 21){
        msg.innerText = "21, nice! Now lets see the dealer."
        setTimeout(function() { 
            stand ();
        }, 1000)
    } else if (userPoints > 21){
        msg.innerText = "Oh uh!"
        hitMeBtn.disabled = true;
        standBtn.disabled = true;
        endGame (1);
    }
}

function stand (){
    hitMeBtn.disabled = true;
    standBtn.disabled = true;
    msg.innerText = "Dealer is thinking...";
    dealerCards.innerHTML = "";
    dealerHand.forEach(element => {     // make dealer cards visible
        dealerCards.innerHTML += `<p class="card" style="color: `+element[2]+`">`+element[0]+`</p>`;
    });
    dealerPointsHtml.innerText = dealerPoints;  // make dealer score visible
    setTimeout(function() {     // Gives 1 second pause so the User can see what happens
        if (dealerPoints < 17 || dealerPoints <= userPoints) {
            drawCard(1);
            stand();    // repeat loop
        } else if (dealerPoints > 16 && dealerPoints < 22) { 
            msg.innerText = "Dealer stands!";
            endGame (2);
        } else if (dealerPoints > 21){
            msg.innerText = "Dealer is over 21!";  
            endGame (3);
        }
    }, 1000)
}

function endGame (condition){
    setTimeout(function() { 
        if (condition == 1) {
            alert("You gambled until you busted!\n\nYou LOSE!");
        } else if (condition == 2) { 
            if (dealerPoints > userPoints) {
                alert(`Dealer points:`+dealerPoints+` | Your points: `+userPoints+`\n\nYou LOSE!`);
            } else if (dealerPoints == userPoints){
                alert(`Dealer points:`+dealerPoints+` | Your points: `+userPoints+`\n\nIt's a TIE!`);
            } /*else if (dealerPoints < userPoints) {   // This won't happen as the dealer will keep going until they are at least equal, or they go over 21
                alert(`Dealer points:`+dealerPoints+` | Your points: `+userPoints+`\n\nYou WIN!`);
            }*/
        } else if (condition == 3){
            alert("The dealer gambled until they busted!\n\nYou WIN!");
        }
    }, 1000)
}