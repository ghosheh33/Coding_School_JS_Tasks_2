function shorterInArray_for(arr){
    let min=arr[0];

    for(let i=1;i<arr.length;i++){
        if(string_len(arr[i])<string_len(min))
            min=arr[i];
    }

    return min;
}


function shorterInArray_while(arr){
    let min=arr[0];
    let i=1;

    while(i<arr.length){
        if(string_len(arr[i])<string_len(min))
            min=arr[i];
        i++
    }

    return min;
}


function string_len(text){
    let i=0;
    while(text.charAt(i)!=""){
        i++
    }
    return i;
}


