class Solution {
    /**
     * @param {number[]} matchsticks
     * @return {boolean}
     */
    makesquare(matchsticks) {
        const total = matchsticks.reduce((acc, sum) => acc + sum, 0);

        if(total % 4 !== 0) return false;

        const target = total / 4;

        matchsticks.sort((a, b) => b - a);

        if(matchsticks[0] > target) return false;

        const sides = [0, 0, 0, 0];

        function backtrack(index){
            if(index === matchsticks.length){
                return sides.every(side => side === target);
            }

            for(let i = 0; i < 4; i++){
                if(sides[i] + matchsticks[index] > target) continue;

                sides[i] += matchsticks[index];

                if(backtrack(index + 1)) return true;

                sides[i] -= matchsticks[index];

                if(sides[i] === 0) break;
            }

            return false;
        }

        return backtrack(0);
    }
}
