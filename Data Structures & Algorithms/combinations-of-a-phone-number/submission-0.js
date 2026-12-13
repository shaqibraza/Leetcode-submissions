class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        if(digits.length === 0) return [];

        const map = {
            "2": "abc",
            "3": "def",
            "4": "ghi",
            "5": "jkl",
            "6": "mno",
            "7": "pqrs",
            "8": "tuv",
            "9": "wxyz"
        };

        const result = [];
        const path = [];

        function backtrack(index){
            if(index === digits.length){
                result.push(path.join(""));
                return;
            }

            const digit = digits[index];
            const letters = map[digit];

            for(let i = 0; i < letters.length; i++){
                path.push(letters[i]);
                backtrack(index + 1);
                path.pop();
            }
        }
        backtrack(0);

        return result;
    }
}
