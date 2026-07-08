function removeFromArray_for(arr,del){
    if(arr[0]==undefined)
        return "array is empty"

    let new_arr=[];
    let count=0;

    for(let i =0;i<arr.length;i++){
        if(arr[i]==del)
            continue;
        new_arr[count]=arr[i];
        count++;
    }
    return new_arr;
}

function removeFromArray_while(arr,del){
    if(arr[0]==undefined)
        return "array is empty"

    let new_arr=[];
    let count=0;
    let i =0;

    while(i<arr.length-1){
        i++
        if(arr[i]==del)
            continue;
        new_arr[count]=arr[i];
        count++;
        
    }
    return new_arr;
}