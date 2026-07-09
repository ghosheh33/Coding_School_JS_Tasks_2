function Palindrome_Check(text){
    let new_text="";
    for(let i=0;i<text.length;i++){
        let ascii=text.charCodeAt(i);
        if((ascii>=65&&ascii<=90)||(ascii>=97&&ascii<=122))
            new_text+=String.fromCharCode(ascii);
    }

    let len=new_text.length;
    for(let i=0;i<len/2;i++){
        if(text[i]==text[len-(i+1)]){
            continue;
        }
        return false;
    }
    return true;
}