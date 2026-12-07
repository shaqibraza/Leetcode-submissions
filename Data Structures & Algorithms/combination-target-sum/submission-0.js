class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @returns {number[][]}
     */
    combinationSum(nums, target) {
        const result = [];
        const path = [];

        function backtrack(start, sum){
            if(sum === target){
                result.push([...path]);
            }

            if(sum > target) return;

            for(let i = start; i < nums.length; i++){
                path.push(nums[i]);

                backtrack(i, sum + nums[i]);

                path.pop();
            }
        }
        backtrack(0, 0);

        return result;
    }
}
