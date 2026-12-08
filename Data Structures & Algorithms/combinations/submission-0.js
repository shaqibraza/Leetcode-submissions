class Solution {
    /**
     * @param {number} n
     * @param {number} k
     * @return {number[][]}
     */
    combine(n, k) {
        const result = [];
        const path = [];

        function backtrack(start){
            if(path.length === k){
                result.push([...path]);
                return;
            }

            for(let i = start; i <= n; i++){
                path.push(i);
                backtrack(i + 1);
                path.pop();
            }
        }
        backtrack(1);

        return result;
    }
}
