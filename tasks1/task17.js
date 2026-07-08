function aveArray_for(arr){
    if(arr[0]==undefined)
        return "array is empty"

    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum/arr.length;

}

function aveArray_while(arr){
    if(arr[0]==undefined)
        return "array is empty"

    let sum=0;
    let i=0;

    while(i<arr.length){
        sum+=arr[i];
        i++;
    }
    return sum/arr.length;
}