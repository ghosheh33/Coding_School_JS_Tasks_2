function palindromes(text){
    let len=text.length;
    for(let i=0;i<len/2;i++){
        if(text[i]==text[len-(i+1)]){
            continue;
        }
        return false;
    }
    return true;
}