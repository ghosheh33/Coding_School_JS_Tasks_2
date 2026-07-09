function Sorting_characters(text){
    let arr=[];
    
    for (let i = 0; i < text.length; i++) {
        arr[i] = text[i];
    }

    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] > arr[j]) {
                let temp = arr[i];
                arr[i] = arr[j];
                arr[j] = temp;
            }
        }
    }

    let new_text="";

    return arr;
    for (let i = 0; i < arr.length; i++) {
        new_text += arr[i];
    }

    return new_text;
}