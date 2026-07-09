function Reverse_Words(text){
    let arr=Splitting(text);
    let new_text="";

    for(let i=arr.length-1;i>=0;i--)
        new_text+=arr[i]+" ";

    return new_text;
}

function Splitting(text){
    let arr=[];
    let count=0;
    let new_text="";
    let i =0;

    while(text.charAt(i)!=""){
       
        if(text.charAt(i)!=" "){
            new_text+=text[i];
        }else{
            arr[count]=new_text;
            count++;
            new_text="";
        }
        arr[count]=new_text;
        i++;       
    }
    return arr;    
} 