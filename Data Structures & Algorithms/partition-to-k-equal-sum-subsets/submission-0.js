class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {boolean}
     */
    canPartitionKSubsets(nums, k) {
        const total = nums.reduce((num, sum) => num + sum, 0);

        if(total % k !== 0) return false;

        const target = total / k;

        nums.sort((a, b) => b - a);

        if(nums[0] > target) return false;

        const parts = new Array(k).fill(0);

        function backtrack(index){
            if(index === nums.length){
                return parts.every(part => part === target);
            }

            for(let i = 0; i < k; i++){
                if(parts[i] + nums[index] > target) continue;

                parts[i] += nums[index];

                if(backtrack(index + 1)) return true;

                parts[i] -= nums[index];

                if(parts[i] === 0) break;
            }

            return false;
        }

        return backtrack(0);
    }
}
