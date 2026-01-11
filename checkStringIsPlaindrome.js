

const str = "Malayalam";

const str1 = "Hindi"

function checkPalindrome(str)
{
    let str1 = str.toLowerCase();
    let s =0;
    let e = str.length-1;

    while(s<e)
    {
        if(str1.charAt(s)!=str1.charAt(e))
        {
            console.log(`${str} is not palindrome`);
            return;
        }
        s++;
        e--;
    }

    console.log(`${str} is palindrome`);
}

checkPalindrome(str);
checkPalindrome(str1);