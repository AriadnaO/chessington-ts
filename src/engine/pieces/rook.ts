import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Rook extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {
        var availableMoves : Array<Square> = new Array();
        const directions: Array<[number,number]> = [[0,-1],[0,1],[-1,0],[1,0]];
        var actual : Square = board.findPiece(this);

        for (const [i, j] of directions) {
            let step=1;

            while(true){
                var newRow = actual.row + i*step;
                var newCol = actual.col + j*step;
                if (newRow < 0 || newRow >= 8 || newCol< 0 || newCol>= 8)
                    break;
                var newMove:Square = new Square(newRow, newCol);
                availableMoves.push(newMove);
                if(board.getPiece(newMove)!= null) break;
                step++;
            }
        }
        return availableMoves;
    }
}
