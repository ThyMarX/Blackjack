# Blackjack
A simple 1 user blackjack game

## How to run to program:
-Download the html, css and js file, and drop them into the same folder.

-Open the html file in any browser (for example Microsoft Edge).

-Start the game by pressing the "Sart new game" button.

## Features:
-The program creates a full deck of cards, and draws a random card from the deck when needed.

-It starts the game by giving the Dealer and User 2 cards (one of the dealers cards are hidden).

-The program will continuously show the 2 Players (Dealer and User) points next to their board (the Dealers points are hidden until it's their turn to draw).

-The program treats the value of all Ace's as "11", until a player gets over 21 points, where it will then count all currently and future drawn Aces as "1" for that player.

-If the user gets 21 points while drawing cards (but not if they get 21 from the first 2 cards) the game program will immedietly pass the turn to the Dealer.

-The user can choose "Hit me" and "Stand" as their 2 options during their turn, and only during their turn.

-When a card is drawn by the dealer there is a 1 second delay so the user can see what happens.

## Things to improve:
Beyond the many extra features and a prettier UI, the code could have been optimized in a myriad of ways, for example:

-The deck of cards could have been made through 3 smaller arrays and put together with loops

-The drawCard() function could have a lot less repetetive code, with for example maps, but i didn't have enough experience to make it work that way.
