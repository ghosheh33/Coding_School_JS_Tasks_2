function Censoring_words(text){
    let new_text="";
    let i;
    let len=text.length;
    if(len<3)
        return text;

    for(i=0;i<len-2;i++){
        if(text.charAt(i)=="b"&&text.charAt(i+1)=="a"&&text.charAt(i+2)=="d"){
            new_text+="good";
            i+=2;
        }else
            new_text+=text[i];
    }
    if(text.charAt(i)!="")
        new_text+=text[i];
    if(text.charAt(i+1)!="")
        new_text+=text[i+1];


    return new_text;
}