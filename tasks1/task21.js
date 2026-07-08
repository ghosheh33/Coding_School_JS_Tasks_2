function powerElementIndex_for(arr){
    let new_arr=[];

    for(let i=0;i<arr.length;i++){
        new_arr[i]=(arr[i]**i)
    }

    return new_arr;
}

function powerElementIndex_while(arr){
    let new_arr=[];
    let i=0;

    while(i<arr.length){
        new_arr[i]=(arr[i]**i)
        i++
    }

    return new_arr;
}