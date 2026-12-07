const  form=document.getElementById("user-info");
const  usernameError=document.getElementById("username-error");
const  passwordError=document.getElementById("password-error");
const  emailError=document.getElementById("email-error");




form.addEventListener("submit",function(event){
    event.preventDefault();
    const formData=new FormData(form);
    checkInput(formData);
    form.requestSubmit(); 
    
});

function checkInput(formData){
    if( checkUsername(formData.get("username"))&&
         checkPassword(formData.get("password"))&&
          checkEmail(formData.get("email")) ){

          }

    
   
}




function showError(errorClass,errorMessage){
   errorClass.classList.add("error");  
   errorClass.innerHTML=errorMessage;
}






function checkUsername(usernameInput){
    const  username=usernameInput.trim();

    if(username===""){
         showError(usernameError,"username can't be empty");
    }
    else if(username.includes(" ")){
        showError(usernameError,"username can't contain space");
    }

    else if(username.length<8){
         showError(usernameError,"username can't be lessthan 8 characters.");
    }
    else if(username.length>25){
          showError(usernameError,"username can't be morethan 25 characters.");
    }
    else if(username.charAt(0).isNaN()){
          showError(usernameError,"username can't start with a number.");

    }
    else {
        return true;
    }
    
     return false; 

}

function checkPassword(passwordInput){
  const passwordRegex = /^(?=.*[a-z])(?=.*\d).{8,}$/;
  if(passwordRegex.test(passwordInput.trim())){
    return true;
  }
  else{
    showError(passwordError,"password must be atleast 8 characters long , contain atleast one digit & atleast one lowercase character");
    return false;  
}


}

function checkEmail(emailInput){
    const  emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
   if(emailRegex.test(emailInput.trim())){
    return true;
   }
    else{
        showError(emailError,"email is not valid");
        return false;
    }


}