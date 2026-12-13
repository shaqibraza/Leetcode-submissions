class Solution {
    /**
     * @param {string} s
     * @return {string[][]}
     */
    partition(s) {
        const result = [];
        const path = [];

        function isPalindrome(part){
            let start = 0;
            let end = part.length - 1;

            while(start < end){
                if(part[start] !== part[end]) return false;

                start++;
                end--;
            }

            return true;
        }

        function backtrack(str){
            if(str.length === 0){
                result.push([...path]);
                return;
            }

            for(let i = 0; i < str.length; i++){
                const part = str.slice(0, i + 1);

                if(isPalindrome(part)){
                    path.push(part);
                    backtrack(str.slice(i + 1));
                    path.pop();
                }
            }
        }

        backtrack(s);

        return result;
    }
}
