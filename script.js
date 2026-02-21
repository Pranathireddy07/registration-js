function reg(e){
    e.preventDefault();

    let allForms=document.forms;
    let myForm=allForms.regForm;

    let nameElem=myForm.name;
    let numberElem=myForm.number;
    let emailElem=myForm.email;
    let passwordElem=myForm.password;
    let confirmPasswordElem=myForm.confirmPassword;

    let name=nameElem.value;
    let number=numberElem.value;
    let email=emailElem.value;
    let password=passwordElem.value;
    let confirmPassword=confirmPasswordElem.value;

    // ✅ FIXED HERE (use myForm instead of form)
    let gender = myForm.gender;
    let address = myForm.address.value;

    if(name==""||number==""||email==""||password==""||confirmPassword==""){
        alert("please fill all the details");
        return false;
    }

    let namePattern = /^[A-Za-z ]{3,50}$/;
    if(!namePattern.test(name)){
        alert("Username must contain only letters and minimum 3 characters");
        return false;
    }

    let numberPattern = /^[6-9][0-9]{9}$/;
    if(!numberPattern.test(number)){
        alert("Enter valid 10 digit mobile number");
        return false;
    }

    let emailPattern = /^[a-z0-9._%+-]{2,50}@[a-z0-9.-]{2,20}\.[a-z]{2,10}$/;
    if(!emailPattern.test(email)){
        alert("Enter valid email address");
        return false;
    }

    let passwordPattern= /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*\W).{8,100}$/;
    if(!passwordPattern.test(password)){
        alert("Password must contain:\n" +
              "At least 1 uppercase letter\n" +
              "At least 1 lowercase letter\n" +
              "At least 1 number\n" +
              "At least 1 special character\n" +
              "Minimum 8 characters");
        return false;
    }

    if(password!=confirmPassword){
        alert("password not matching");
        return false;
    }

    let genderSelected = false;
    for(let i=0; i<gender.length; i++){
        if(gender[i].checked){
            genderSelected = true;
            break;
        }
    }

    if(!genderSelected){
        alert("Please select your gender");
        return false;
    }

    // ✅ Address Validation (this will now work)
    if(address == ""){
        alert("Please enter your address");
        return false;
    }

    // ✅ Success Message
    alert("Successfully Completed the Registration!!! 🎉");

    console.log(name, number, email, password, confirmPassword);

    nameElem.value="";
    numberElem.value="";
    emailElem.value="";
    passwordElem.value="";
    confirmPasswordElem.value="";
}

    




   