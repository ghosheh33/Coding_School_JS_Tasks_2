function Formatting_strings(text){
    let new_text="";
    let i=0;

    while(text.charAt(i)!="."){
        new_text+=text[i];
        i++
    }
    new_text+=text[i];
    new_text+=text[i+1];
    let num1=text.charCodeAt(i+2)-48;
    let num2=text.charCodeAt(i+3)-48;
        if(num2<5){
             new_text+=text[i+2];
        }else{
            new_text+=String.fromCharCode(num1+49);
        }
    return new_text;
}
