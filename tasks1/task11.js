function slice(arr,start ,end){
    if(arr[0]==undefined)
        return "array is empty"
    
    let new_arr=[];
    let count=0;

    if(end==undefined){
        end=arr.length;
    }/*else if(end<0){
        end=arr.length+end;
    }*/


    if(start==undefined){
        start=0;
    }else if(start<0){
        count=start*-1;
        start=end-count;
        count=0;
    }

    for(let i =start ;i<end;i++){
        new_arr[count]=arr[i];
        count++
        }
    return new_arr;
}

function arrayExceptLast(arr){
    return slice(arr,-1)
}

let names=[0,1,2,3,4,5];
console.log(arrayExceptLast(names));