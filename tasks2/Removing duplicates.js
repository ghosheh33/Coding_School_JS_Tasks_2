function Removing_duplicates(text){
    let new_text=text[0];
    let i;

    for(i=1;i<text.length;i++){
        if(text.charAt(i)!=new_text.charAt(new_text.length-1))
            new_text+=text[i];
    }
    return new_text;
}