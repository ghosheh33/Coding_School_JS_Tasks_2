function Converting_case(text){
    let new_text;

    if(text.charCodeAt(0)>=97&&text.charCodeAt(0)<=122)
        new_text=String.fromCharCode(text.charCodeAt(0)-32);
    else
        new_text=text[0];
    
    let i=0;
    
     while(text.charAt(i)!=""){
        if(text.charAt(i)==" "&&text.charAt(i+1)!=" "&& (text.charCodeAt(i+1)<65||text.charCodeAt(i+1)>90) &&(text.charCodeAt(i+1)>=97&&text.charCodeAt(i+1)<=122) ){
            let Ascii=text.charCodeAt(i+1);
            new_text+=String.fromCharCode(Ascii-32);
        }else if(i+1<text.length){
            new_text+=text[i+1];
        }
        i++;
    }

    return new_text;
}