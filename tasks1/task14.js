function minInArray_for(arr){
    if(arr[0]==undefined)
        return "array is empty"
    
    let min=arr[0];

    for(let i =1;i<arr.length;i++){
        if(arr[i]<min){
            min=arr[i];
        }
    }
    return min;
}

function minInArray_while(arr){
    if(arr[0]==undefined)
        return "array is empty"

    let min=arr[0];
    let i =1;

    while(i<arr.length){
        if(arr[i]<min){
            min=arr[i];
        }
        i++
    }
    return min;
}