function Trimming_whitespace(text){
    let new_text="";
    let start=0;
    let end=text.length-1;
    
    
    while(text.charAt(start)==" "){
        start++;
    }
    while(text.charAt(end)==" "){
        end--;
    }

    for(i=start;i<=end;i++){
        new_text+=text[i];
    }
    return new_text;
}