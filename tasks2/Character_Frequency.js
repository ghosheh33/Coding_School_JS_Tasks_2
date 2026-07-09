function Character_Frequency(text){
    let count=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
    
    for(let i=0;i<text.length;i++){
        let ascii=text.charCodeAt(i);
        count[ascii-97]+=1;
    }

    let out={}

    for(let i=0;i<count.length;i++)
        out[String.fromCharCode(i+97)]=count[i]

    return out;
}