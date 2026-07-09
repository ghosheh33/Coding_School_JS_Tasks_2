function Replace_Vowels_with_Numbers(text){
    let new_text="";
    
    for(let i=0;i<text.length;i++){
        switch(text.charAt(i)){
            case "a": new_text+=1; break;
            case "e": new_text+=2; break;
            case "i": new_text+=3; break;
            case "o": new_text+=4; break;
            case "u": new_text+=5; break;
            default:new_text+=text[i];
        }
    }
    return new_text;

}