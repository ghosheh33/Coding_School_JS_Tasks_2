function Substrings(text){
    text+=" ";
    let new_text;
    let i=0;

    while(text.charAt(i)!=" "){
        new_text+=text.charAt(i);
        i++;
    }
    return new_text;
}