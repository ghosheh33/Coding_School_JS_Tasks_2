function Replacing_characters(text){
    let new_text;
    let i=0;

    while(text.charAt(i)!=""){
        if(text[i]=="a")
            new_text+="e";
        else
            new_text+=text[i];
        i++;
    }
    return new_text;
}