function Extracting_numbers(text){
    let arr=[];
    count=0;

    for(let i=0;i<text.length;i++){
        let ascii=text.charCodeAt(i);
        if(ascii>=48&&ascii<=57){
            arr[count]=ascii-48;
            count++;
        }
    }
    return arr;
}