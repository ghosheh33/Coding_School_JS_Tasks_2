function Validating_email_com(text){
    let len=text.length;

    if(!(text.charAt(len-1)=="m"&&text.charAt(len-2)=="o"&&text.charAt(len-3)=="c"&&text.charAt(len-4)=="."&&text.charAt(0)!="@"))
        return false;

    for(let i =0;i<len-5;i++)
        if(text.charAt(i)=="@")
            return true;
    return false;

}