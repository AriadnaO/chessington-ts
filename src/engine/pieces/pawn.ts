import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Pawn extends Piece {
    private firstMove: boolean = true;
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {
        var availableMoves : Array<Square> = new Array();
        var way : number = 1;
        if (this.player == Player.BLACK){
            way = -1;
        }
        var directions: Array<[number,number]> = [[way,-1],[way,1],[way,0]];
        if (this.firstMove){
            directions.push([way*2,0]);
        }
        var actual : Square = board.findPiece(this);
        var k: number=0;
        for (const [i,j] of directions) {
            var newMove: Square = new Square(actual.row + i, actual.col + j);
            if (0 <= newMove.row && newMove.row < 8 && 0 <= newMove.col && newMove.col < 8) {
                if (k <= 1) {
                    if (board.getPiece(newMove) != null) {
                        availableMoves.push(newMove);
                    }
                } else if (k == 2) {
                    if(board.getPiece(newMove) == null) availableMoves.push(newMove);
                } else {
                    if(board.getPiece(newMove) == null && board.getPiece(new Square(actual.row + way, actual.col)) == null) availableMoves.push(newMove);
                }
            }
            k++;
        }
        return availableMoves;
    }
    override moveTo(board: Board, newSquare: Square) {
        if (this.firstMove) this.firstMove= false;
        super.moveTo(board, newSquare);
    }
}
