function Checking_anagrams(text1,text2){

    if(text1.length!=text2.length)
        return false;

    let count=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    
    for(let i=0;i<text1.length;i++){
        let ascii=text1.charCodeAt(i);
        count[ascii-97]+=1;
    }

    for(let i=0;i<text2.length;i++){
        let ascii=text2.charCodeAt(i);
        count[ascii-97]-=1;
    }

    for(let i=0;i<text2.length;i++)
        if(count[i]>0)
            return false

    return true;
}