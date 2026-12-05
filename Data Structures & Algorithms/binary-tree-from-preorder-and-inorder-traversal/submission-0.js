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
     * @param {number[]} preorder
     * @param {number[]} inorder
     * @return {TreeNode}
     */
    buildTree(preorder, inorder) {
        function build(pre, left, right){
            if(left > right) return null;

            const root = new TreeNode(preorder[pre]);

            const idx = search(left, right, root.val);

            const leftSubtreeSize = idx - left;

            root.left = build(pre + 1, left, idx - 1);
            root.right = build(pre + leftSubtreeSize + 1, idx + 1, right);

            return root;
        }

        function search(left, right, val){
            for(let i = left; i <= right; i++){
                if(inorder[i] === val) return i;
            }
        }

        return build(0, 0, inorder.length - 1);
    }
}
