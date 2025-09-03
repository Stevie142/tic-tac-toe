//This gets a reference to the elements in the HTML document
const setGridButton = document.querySelector("#setGrid");
const gridSizeInput =document.querySelector("#gridSize");
const cellContainer = document.querySelector("#cellContainer");
const statusText = document.querySelector("#statusText");

const Game = {
    currentPlayer: "X",
    board: [],
    gameOver: false,


   createBoard(gridSize) {
        // Reset game state
        this.board = Array(gridSize * gridSize).fill("");
        this.currentPlayer = "X"; 
        this.gridSize = gridSize; 
        cellContainer.innerHTML = "";
        statusText.textContent = "";

        // Set up grid layout
        cellContainer.style.display = "grid";
        cellContainer.style.gridTemplateColumns = `repeat(${gridSize}, 1fr)`;

        for (let i = 0; i < gridSize * gridSize; i++) {
            const cell = document.createElement("div");
            cell.className = "cell";
            cell.setAttribute("data-index", i);

            cell.addEventListener("click", () => this.handleCellClick(cell, i));

            // Add cell to the grid
            cellContainer.appendChild(cell);
        }
    },

    // Method to handle cell clicks
    handleCellClick(cell, index) {
        if (this.board[index] === "" && !this.gameOver) {
            this.board[index] = this.currentPlayer; 
            cell.textContent = this.currentPlayer;  

            this.checkWin(); // This only runs if a cell is clicked 

        
            this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";

            console.log(this.board);
        }
    },

    checkWin() {
        // Win checking logic to be implemented
        //Check for horizontals
       
        /*We can add all the values to a hash map and if the length of the hash
        map is 1 then we know that all the values are the same and we have a win
        */
        for ( let row = 0; row < this.gridSize; row++) {
            let rowSet = new Set();

            for (let col = 0; col < this.gridSize; col++) {
                let index = row * this.gridSize + col;
                let value = this.board[index];
                rowSet.add(value);
                
            }
            if (rowSet.size === 1 && !rowSet.has("")) {
                statusText.textContent = `${this.currentPlayer} wins!`;
                this.gameOver = true;
            }
        }

        //Check for verticals
        for ( let col = 0; col < this.gridSize; col++)
        {
            let colSet = new Set();
            for( let row = col; row < this.board.length; row += this.gridSize)
            {
                let index = row + this.gridSize
                let value = this.board[row];
                colSet.add(value);
            }
            if (colSet.size === 1 && !colSet.has("")) {
                statusText.textContent = `${this.currentPlayer} wins!`;
                this.gameOver = true;
            }

            
        }

}   
};

setGridButton.addEventListener("click", function() {
    const gridSize = parseInt(gridSizeInput.value);
    Game.createBoard(gridSize)
});



//To implement win checking this is what you can do
// So the board is set up like 
/*
    This is a 3x3 grid
    0 | 1 | 2 ..
    3 | 4 | 5 .. 
    6 | 7 | 8 .. 

    So in order to win the board array can be either
    Horizontal: [O, O, O]
    Vertical: ['O', ' ', ' ', 'O','  ', ' ', 'O'] spacing is 2 less than the grid size
    THIS ON IS IFFFY need to check on it 
        Diagonal: ['O', ' ', ' ', ' ', 'O', ' ', ' ', ' ', 'O']  Spacing is the grid size
        OR  ['', '', 'O', '', 'O', '', 'O', '', ''] spacing is grid size - 2 
            we can do a check to make sure its not the first or last element
            to ensure that its an valid diagonal win
    So we would have to check for the first occurance of a mark and then 
*/
