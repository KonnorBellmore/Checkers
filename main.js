// D = dark piece, L = light/red piece, null = empty square
var gameBoard = [
    [null, "D", null, "D", null, "D", null, "D"],
    ["D", null, "D", null, "D", null, "D", null],
    [null, "D", null, "D", null, "D", null, "D"],
    [null, null, null, null, null, null, null, null],
    [null, null, null, null, null, null, null, null],
    ["L", null, "L", null, "L", null, "L", null],
    [null, "L", null, "L", null, "L", null, "L"],
    ["L", null, "L", null, "L", null, "L", null]
];

function buildBoard() {
    var board = document.getElementById("checkerBoard");

    for (var row = 0; row < gameBoard.length; row++) {
        for (var column = 0; column < gameBoard[row].length; column++) {
            var square = document.createElement("div");
            square.className = "checkerSquare";

            if ((row + column) % 2 == 0) {
                square.className += " lightSquare";
            } else {
                square.className += " darkSquare";
            }

            if (gameBoard[row][column] != null) {
                var piece = document.createElement("div");

                if (gameBoard[row][column] == "D") {
                    piece.className = "blackPiece";
                } else {
                    piece.className = "redPiece";
                }

                square.appendChild(piece);
            }

            board.appendChild(square);
        }
    }
}
