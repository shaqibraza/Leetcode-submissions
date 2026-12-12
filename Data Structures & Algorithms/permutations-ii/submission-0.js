class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permuteUnique(nums) {
        nums.sort((a, b) => a - b);
        const result = [];
        const path  = [];
        const used = new Array(nums.length).fill(false);

        function backtrack(){
            if(nums.length === path.length){
                result.push([...path]);
                return;
            }

            for(let i = 0; i < nums.length; i++){
                if(used[i]) continue;

                if(i > 0 && nums[i] === nums[i - 1] && !used[i - 1]) continue;

                path.push(nums[i]);
                used[i] = true;

                backtrack();

                path.pop();
                used[i] = false;
            }
        }
        backtrack();

        return result;
    }
}
