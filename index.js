function signUp(userName){
    let usernames = ['John','Dru','Bruce','Kuro','Gru']
    for(let char of usernames){
        if(userName == char){
            return "User Already Regsistered, Please Login"
        }else {
            usernames.push(userName)
            return "Signup Sucessfull, Please Login"
        }
    }
}
function login(userName,password){
    let usernames = ['John','Dru','Bruce','Kuro','Gru']
    let userExists = false;
    for( let char of usernames){
        if(userName == char){
            userExists = true;
            break;
        }
    }
    if(userName = false){
            return "User Not Found, Please Signup";
        }else if(password !== "Emp@123" ){ 
            return "Wrong password";
        }else {
            return "Login sucessfull...";
        }
    
}