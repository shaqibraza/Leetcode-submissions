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
     * @return {boolean}
     */
    isValidBST(root) {
        function traverse(node, min, max){
            if(node === null) return true;

            if(node.val <= min || node.val >= max){
                return false;
            }

            let leftAns = traverse(node.left, min, node.val);
            let rightAns = traverse(node.right, node.val, max);

            return leftAns && rightAns;
        }

        const Long_MAX_VALUE = 2n ** 63n - 1n;   // 9223372036854775807n
        const Long_MIN_VALUE = -(2n ** 63n);      // -9223372036854775808n   

        return traverse(root, Long_MIN_VALUE, Long_MAX_VALUE);
    }
}
