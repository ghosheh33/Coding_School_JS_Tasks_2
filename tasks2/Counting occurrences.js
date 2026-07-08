function Counting_occurrences(text,char){
    let count=0;
    let i=0;

    while(text.charAt(i)!=""){
        if(text[i]==char)
            count++
        i++;
    }
    return count;
}