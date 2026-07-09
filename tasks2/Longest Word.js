function Longest_Word(text){
    let long_word="";
    let test_word="";
    let i=0;

   while(text.charAt(i)!=""){
        test_word+=text[i];
        if(text.charAt(i)!=" "){    
            if(long_word.length<test_word.length){
                long_word=test_word;
            }
        }else{
            test_word = "";
        }
        i++;
    }

    
return long_word;
}