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
     * @return {number}
     */
    goodNodes(root) {
        let count = 0;

        function traverse(node, maxValue){
            if(node === null) return;

            if(node.val >= maxValue){
                count++;
                maxValue = node.val;
            }

            traverse(node.left, maxValue);
            traverse(node.right, maxValue);
        }
        traverse(root, root.val);

        return count;
    }
}
