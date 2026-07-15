import Piece from './piece';
import Player from '../player';
import Board from '../board';
import Square from "../square";

export default class Rook extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {
        const directions: Array<[number,number]> = [[0,-1],[0,1],[-1,0],[1,0]];
        return super.getMoveswithDirections(board, directions, true);
    }
}
