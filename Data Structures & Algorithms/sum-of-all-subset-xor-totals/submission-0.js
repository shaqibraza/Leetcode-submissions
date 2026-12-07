class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    subsetXORSum(nums) {
        let total = 0;

        function backtrack(start, xor){
            total += xor;

            for(let i = start; i < nums.length; i++){
                backtrack(i + 1, xor ^ nums[i]);
            }
        }
        backtrack(0, 0);

        return total;
    }
}
