function evenIndexOddLength_for(arr){
    let new_arr=[];
    let cout=0;
    for(let i=0;i<arr.length;i+=2){
        if(string_len(arr[i])%2==1){
            new_arr[cout]=arr[i];
            cout++;
        }
    }
    return new_arr;

}

function evenIndexOddLength_for(arr){
    let new_arr=[];
    let cout=0;
    let i=0;
    
    while(i<arr.length){
        if(string_len(arr[i])%2==1){
            new_arr[cout]=arr[i];
            cout++;
        }
        i+=2
    }
    return new_arr;

}

function string_len(text){
    let i=0;
    while(text.charAt(i)!=""){
        i++
    }
    return i;
}