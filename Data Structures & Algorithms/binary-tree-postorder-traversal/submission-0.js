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
    postorderTraversal(root) {
        const result = [];

        function traverse(node){
            if(node === null) return;

            traverse(node.left);
            traverse(node.right);

            result.push(node.val);
        }
        traverse(root);

        return result;
    }
}
