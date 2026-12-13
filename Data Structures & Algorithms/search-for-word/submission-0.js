class Solution {
    /**
     * @param {character[][]} board
     * @param {string} word
     * @return {boolean}
     */
    exist(board, word) {
        const rows = board.length;
        const cols = board[0].length;

        const directions = [
            [0, 1],
            [0, -1],
            [1, 0],
            [-1, 0]
        ];

        function dfs(r, c, index){
            if(index === word.length) return true;

            if(r < 0 || r >= rows || c < 0 || c >= cols) return false;

            if(board[r][c] !== word[index]) return false;

            const temp = board[r][c];
            board[r][c] = "#";

            for(const [dr, dc] of directions){
                const newRow = r + dr;
                const newCol = c + dc;

                if(dfs(newRow, newCol, index + 1)){
                    board[r][c] = temp;
                    return true;
                }
            }

            board[r][c] = temp;
            return false;
        }

        for(let r = 0; r < rows; r++){
            for(let c = 0; c < cols; c++){
                if(dfs(r, c, 0)) return true;
            }
        }

        return false;
    }
}
