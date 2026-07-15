import Piece from './piece';
import Player from '../player';
import Board from '../board';

export default class King extends Piece {
    public constructor(player: Player) {
        super(player);
    }

    public getAvailableMoves(board: Board) {
        const directions: Array<[number,number]> = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
        return super.getMoveswithDirections(board, directions, false);
    }
}
