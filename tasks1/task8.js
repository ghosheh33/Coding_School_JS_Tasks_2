function middleOfArray(arr){
    let length=arr.length;
    if(length%2==0)
        return `${arr[(length/2)-1]} ${arr[length/2]}`;
    return arr[(length/2)-0.5] ; 
}
