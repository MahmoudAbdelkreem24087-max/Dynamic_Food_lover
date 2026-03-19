document.getElementById("form").addEventListener("submit",function(e){
    e.preventDefault();
let name= document.getElementById("name").value;
let email= document.getElementById("email").value;
let  subject= document.getElementById("subject").value;
let nameError=document.getElementById("name-error");
let emailError=document.getElementById("email-error");
let subjectError=document.getElementById("subject-error");
let valid = true ;

if(name===""){
    nameError.innerHTML ="please enter your name"
    nameError.style.color = "red"
    valid=false
}
else if(name.length > 15 || name.length < 3){
    nameError.innerHTML ="Name must be 3-15 charset"
    nameError.style.color = "red"
    valid=false
}
else{
    nameError.style.display ="none"
}

if(email===""){
    emailError.style.color = "red"
    emailError.innerHTML ="please enter your email"
    valid=false
}
else if(email.indexOf("@")===-1||email.indexOf(".")===-1){
     
    emailError.innerHTML ="please enter a valid email"
    emailError.style.color = "red"
    valid=false
}
else{
    emailError.style.display ="none"
}
if(subject===""){
    subjectError.innerHTML = "please fill this field"
    subjectError.style.color = "red"

}
else{
    subjectError.style.display ="none"
}

});