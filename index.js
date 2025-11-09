function signUp(userName){
    usernames = ['John','Dru','Bruce','Kuro','Gru']
    for(char of usernames){
        if(userName == char){
            return "User Already Regsistered, Please Login"
        }else {
            usernames.push(userName)
            return "Signup Sucessfull, Please Login"
        }
    }
}