function evenNumberEvenIndex(arr){
    let new_arr=[];
    let cout=0;

    for(let i=0;i<arr.length;i+=2){
        if(arr[i]%2==0){
            new_arr[cout]=arr[i];
            cout++;
        }
    }
    return new_arr;

}