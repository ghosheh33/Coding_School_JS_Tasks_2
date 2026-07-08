function Upper(text){
    let i=0;
    let new_text="";
    
    while(text.charAt(i)!=""){   
        let Ascii=text.charCodeAt(i);
        if(Ascii<=122&&Ascii>=97){
            new_text+=String.fromCharCode(Ascii-32);
        }else{
            new_text+=text[i];
        }
        
        i++;
    }
    return new_text;

}
function lower(text){
     let i=0;
    let new_text="";
    
    while(text.charAt(i)!=""){   
        let Ascii=text.charCodeAt(i);
        if(Ascii<=90&&Ascii>=65){
            new_text+=String.fromCharCode(Ascii+32);
        }else{
            new_text+=text[i];
        }
        
        i++;
    }
    return new_text;
}