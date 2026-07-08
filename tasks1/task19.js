function repeatChar_for(string,char){
    let count=0;
    for(let i=0;i<string_len(string);i++){
        if(string.charAt(i)==char)
            count++;
    }

    return count;

}


function repeatChar_for(string,char){
    let count=0;
    let i=0;

    while(i<string_len(string)){
        if(string.charAt(i)==char)
            count++;
        i++;
    }

    return count;

}



function string_len(text){
    let i=0;
    while(text.charAt(i)!=""){
        i++
    }
    return i;
}