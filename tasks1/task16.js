function oddArray_for(arr){
    if(arr[0]==undefined)
        return "array is empty"

    let new_arr=[];
    let count=0;

    for(let i =0;i<arr.length;i++){
        if(arr[i]%2==0)
            continue;
        new_arr[count]=arr[i];
        count++;
    }
    return new_arr;
}

function oddArray_while(arr){
    if(arr[0]==undefined)
        return "array is empty"

    let new_arr=[];
    let count=0;
    let i =-1;

    while(i<arr.length-1){
        i++;

        if(arr[i]%2==0)
            continue;
        
        new_arr[count]=arr[i];
        count++;
        
        
        
    }
    return new_arr;
}