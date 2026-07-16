import Player from '../player';
import Board from '../board';
import Square from '../square';

export default class Piece {
    public player: Player;

    public constructor(player: Player) {
        this.player = player;
    }

    public getAvailableMoves(board: Board) {
        throw new Error('This method must be implemented, and return a list of available moves');
    }

    public moveTo(board: Board, newSquare: Square) {
        const currentSquare = board.findPiece(this);
        board.movePiece(currentSquare, newSquare);
    }
    public getMoveswithLongStep(board: Board, directions: Array<[number,number]>) {
        var availableMoves : Array<Square> = [];
        var actual : Square = board.findPiece(this);
        for (const [i, j] of directions) {
            for(let step= 1; step<8;step++) {
                var newRow = actual.row + i*step;
                var newCol = actual.col + j*step;
                if (newRow < 0 || newRow >= 8 || newCol< 0 || newCol>= 8)
                    break;
                var newMove:Square = new Square(newRow, newCol);
                availableMoves.push(newMove);
                if(board.getPiece(newMove)!= null) break;
            }
        }
        return availableMoves;
    }
    public getMovesWithSingleStep(board: Board, directions: Array<[number,number]>) {
        var availableMoves : Array<Square> = [];
        const actual: Square = board.findPiece(this);
        for (const [i, j] of directions) {
            var newRow = actual.row + i;
            var newCol = actual.col + j;
            if (newRow < 0 || newRow >= 8 || newCol< 0 || newCol>= 8)
                break;
            var newMove:Square = new Square(newRow, newCol);
            availableMoves.push(newMove);
            if(board.getPiece(newMove)!= null) break;
            }
        return availableMoves;
    }
    public getMoveswithDirections(board: Board, directions: Array<[number,number]>, longStep:boolean) {
        if (longStep) return this.getMoveswithLongStep(board, directions);
        else return this.getMovesWithSingleStep(board, directions);
    }
}
