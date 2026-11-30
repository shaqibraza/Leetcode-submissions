class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    decodeString(s) {
        const numberStack = [];
        const stringStack = [];

        let num = 0;
        let current = "";

        for(const char of s){
            if(char >= "0" && char <= "9"){
                num = num * 10 + Number(char);
            }else if(char === "["){
                numberStack.push(num);
                stringStack.push(current);

                num = 0;
                current = "";
            }else if(char === "]"){
                let count = numberStack.pop();
                let prev = stringStack.pop();

                current = prev + current.repeat(count);
            }else{
                current += char;
            }
        }

        return current;
    }
}
