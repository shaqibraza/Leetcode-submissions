/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number[]}
     */
    rightSideView(root) {
        const result = [];

        function helper(root, result, level){
            if(root === null) return;

            if(result.length === level){
                result.push(root.val);
            }

            helper(root.right, result, level + 1);
            helper(root.left, result, level + 1);
        }

        helper(root, result, 0);

        return result;
    }
}
