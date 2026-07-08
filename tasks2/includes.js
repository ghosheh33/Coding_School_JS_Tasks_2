function includes(text,word){
    let len_Word=word.length;
    let len_text=text.length;
    let count_sane=0;

    if(len_Word>len_text ||len_Word==0||len_text==0)
        return false;

    for(let i=0;i<len_text;i++){
        if(text[i]==word[i]){
            
            for(let j=0;j<len_Word;j++){
                if(text[i+j]==word[j]){
                    count_sane++;
                    if(len_Word==count_sane)
                        return true;
                }else
                    break;
            }
        }        
        else
            count_sane=0;
    }
    return false;
}
