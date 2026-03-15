"use strict";

window.onload = function()
{
    oGameData.initGlobalObject();
    oGameData.checkForGameOver();
};

//Testutskrifter
/*
console.log( oGameData );
oGameData.initGlobalObject();
console.log( oGameData.gameField );
console.log( oGameData.checkForGameOver() );
*/

/*
console.log( oGameData.checkHorizontal() );
console.log( oGameData.checkVertical() );
console.log( oGameData.checkDiagonalLeftToRight() );
console.log( oGameData.checkDiagonalRightToLeft() );
console.log( oGameData.checkForDraw() );
*/



/**
 * Globalt objekt som innehåller de attribut som ni skall använda.
 * Initieras genom anrop till funktionern initGlobalObject().
 */
let oGameData = {};

/**
 * Initerar det globala objektet med de attribut som ni skall använda er av.
 * Funktionen tar inte emot några värden.
 * Funktionen returnerar inte något värde.
 */
oGameData.initGlobalObject = function() {

    //Datastruktur för vilka platser som är lediga respektive har brickor
    oGameData.gameField = Array('', '', '', '', '', '', '', '', '');
    
    /* Testdata för att testa rättningslösning */
    //oGameData.gameField = Array('X', 'X', 'X', '', '', '', '', '', '');
    //oGameData.gameField = Array('X', '', '', 'X', '', '', 'X', '', '');
    //oGameData.gameField = Array('X', '', '', '', 'X', '', '', '', 'X');
    //oGameData.gameField = Array('', '', 'X', '', 'X', '', 'X', '', '');
    //oGameData.gameField = Array('X', 'O', 'X', 'O', 'X', 'O', 'O', 'X', 'O');

    //Indikerar tecknet som skall användas för spelare ett.
    oGameData.playerOne = "X";

    //Indikerar tecknet som skall användas för spelare två.
    oGameData.playerTwo = "O";

    //Kan anta värdet X eller O och indikerar vilken spelare som för tillfället skall lägga sin "bricka".
    oGameData.currentPlayer = "";

    //Nickname för spelare ett som tilldelas från ett formulärelement,
    oGameData.nickNamePlayerOne = "";

    //Nickname för spelare två som tilldelas från ett formulärelement.
    oGameData.nickNamePlayerTwo = "";

    //Färg för spelare ett som tilldelas från ett formulärelement.
    oGameData.colorPlayerOne = "";

    //Färg för spelare två som tilldelas från ett formulärelement.
    oGameData.colorPlayerTwo = "";

    //"Flagga" som indikerar om användaren klickat för checkboken.
    oGameData.timerEnabled = false;

    //Timerid om användaren har klickat för checkboxen. 
    oGameData.timerId = null;

    oGameData.oResult = 
    {
        
        row_result: function(symbol)
        {
            for (let i = 0; i < 3; i++)
            {
                if
                (
                oGameData.gameField[0+i*3] === symbol && 
                oGameData.gameField[1+i*3] === symbol && 
                oGameData.gameField[2+i*3] === symbol
                )
                {
                    return true;
                } 
            }
        }
,       column_result: function(symbol)
        {
            for (let i = 0; i < 3; i++)
            {
                if
                (
                oGameData.gameField[0+i] === symbol && 
                oGameData.gameField[3+i] === symbol && 
                oGameData.gameField[6+i] === symbol
                )
                {
                    return true;
                }
            }
        }
,       diagonal_left_result: function(symbol)
        {
            if
            (
            oGameData.gameField[0] === symbol && 
            oGameData.gameField[4] === symbol && 
            oGameData.gameField[8] === symbol
            )
            {
                return true;
            }
        }
,       diagonal_right_result: function(symbol)
        {
            if
            (
            oGameData.gameField[2] === symbol && 
            oGameData.gameField[4] === symbol && 
            oGameData.gameField[6] === symbol
            )
            {
                return true;
            }
        }
,       draw: function()
        {
            for (let i = 0; i <= 9; i++)
            {
                if (oGameData.gameField[i] === '')
                { return true; }
            }
        }
    }
}


class leobot
{
    constructor(playerchar) {this.p = playerchar;}
    //private variables one for what turn the bot is on 
    //and the other for the moves the bot can do on said turn
    #botturn = 0;
    #layerouterindex = 0;
    #layerinnerindex = 0;

    turn(board)
    {
        //supposed to load the board info
        oGameData.gameField = board;

        //takes the orderstack integer as the gamefield index
        oGameData.gameField[this.orderstack()] = this.p;

        //supposed to return the board info
        board = oGameData.gameField;
        return board;
    }
    //gives a integer number from 0 to 8 (hopefully)
    orderstack()
    {
        //i have no idea how to win or even draw when i'm not first
        //i respect and fear you too much, therefore...
        if(oGameData.gameField[4] !== this.p && oGameData.gameField[4] !== '')
        {
            let y = 4;
            while (oGameData.gameField[y] !== this.p && oGameData.gameField[y] !== '')
            {
            //RANDOM BULLSHIT GO!!!
            y = Math.floor(Math.random() * 9);
            }
            return y;
        }

        //originally i used loads of if statements but that got wonky really quickly
        //therefore i did this, it's kinda a tree... now that i'm writing this i had the
        //sudden realisation that there prolly is a tree data structure which would have been 
        //better than this... rip.
        const layerone = [[4, 4], [4, 4]];
        const layertwo = [[0, 0], [2, 2]];
        const layerthree = [[8, 1], [6, 1]];
        const layerfour = [[2, 7], [0, 7]];

        const arraylist = [layerone, layertwo, layerthree, layerfour];

    
        // turns an array[][][] into a layerindex
        const layer = arraylist[this.#botturn];
        const layerindex = layer[this.#layerouterindex][this.#layerinnerindex];

        if
        (
            oGameData.gameField[layerindex] === ''
        )
        {
            let x = layerindex;
            //technically this needs to have something after to break if
            //it becomes a four but i'm willing to take that risk
            this.#botturn++; 
            return x;
        }
        //if square isn't available it changes the array by one and redoes the algorithm recursively
        else if 
        (
            oGameData.gameField[layerindex] !== ''
        )
        {
            this.#layerinnerindex++;

            if (this.#layerinnerindex > 1)
            {
                this.#layerinnerindex = 0;
                this.#layerouterindex++;
            }

            if (this.#layerouterindex > 1)
            {
                this.#layerouterindex = 0;
            }

            //just for safeties sake
            //i don't even know if this is correct code but fuck it.
            if (this.#botturn === 10)
            {
                throw new error("shit hit the fan")
            }

            //recursivly retries this code
            return this.orderstack();
        }
    }
}


/**
 * Kontrollerar för tre i rad.
 * Returnerar 0 om det inte är någon vinnare, 
 * returnerar 1 om spelaren med ett kryss (X) är vinnare,
 * returnerar 2 om spelaren med en cirkel (O) är vinnare eller
 * returnerar 3 om det är oavgjort.
 * Funktionen tar inte emot några värden.
 */
oGameData.checkForGameOver = function() 
{
    if 
    (
        oGameData.oResult.row_result('X') === true ||
        oGameData.oResult.column_result('X') === true ||
        oGameData.oResult.diagonal_left_result('X') === true ||
        oGameData.oResult.diagonal_right_result('X') === true 
    )
    { return 1; }

    else if
    (
        oGameData.oResult.row_result('O') === true ||
        oGameData.oResult.column_result('O') === true ||
        oGameData.oResult.diagonal_left_result('O') === true ||
        oGameData.oResult.diagonal_right_result('O') === true 
    )
    { return 2; }

    else if (oGameData.oResult.draw === true)
    { return 3; }

    else
    { return 0; }
}