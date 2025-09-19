

let Login=document.getElementById("login");
function login() {
    let Loginbtn=document.getElementById("loginBtn");
let Registerbtn=document.getElementById("registerBtn");
let Register=document.getElementById("register");

    Login.style.left="4px";
    Register.style.right="-520px";
    Loginbtn.className+=" white-btn "
    Registerbtn.className="btn";
    Login.style.opacity=1;
    Register.style.opacity=0;
}
function register() {
let Loginbtn=document.getElementById("loginBtn");
let Registerbtn=document.getElementById("registerBtn");
let Login=document.getElementById("login");
let Register=document.getElementById("register");

    Login.style.left="-520px";
    Register.style.right="4px";
    Loginbtn.className="btn"
    Registerbtn.className+=" white-btn ";
    Login.style.opacity=0;
    Register.style.opacity=1;
}
function myMenfunction() {
    let NavMenu=document.getElementById("navMenu");
    if(NavMenu.className==="nav-menu"){
        NavMenu.className+=" responsive";
    }
    else{
        NavMenu.className ="nav-menu"
    }
}



/*///////////////////////////////////////////////////////////////////// Sign up */




// let Signupbtn=document.getElementById("signupbtn");

// let userInputs=document.querySelectorAll("input:not([type='submit'])");


// Signupbtn.addEventListener("click",function (e) {
//     e.preventDefault()
//     let con=0;
//     let Firstname=document.getElementById("firstname");
//     let Lastname=document.getElementById("lastname");
//     let Registeras=document.getElementById("registeras");
//     let Phone=document.getElementById("phone");
//     let Email=document.getElementById("email");
//     let password=document.getElementById("password");
//     let Confirmpassword=document.getElementById("confirmpassword");
//     let Age=document.getElementById("age");
//     Firstname.nextElementSibling.innerHTML= ""
//     Lastname.nextElementSibling.innerHTML= ""
//     Registeras.nextElementSibling.innerHTML= ""
//     Phone.nextElementSibling.innerHTML= ""
//     Email.nextElementSibling.innerHTML= ""
//     password.nextElementSibling.innerHTML= ""
//     Confirmpassword.nextElementSibling.innerHTML= ""
//     Age.nextElementSibling.innerHTML= ""
//     for (let i = 0; i < userInputs.length; i++) {
//         if(userInputs[i].value==0){
//             userInputs[i].nextElementSibling.innerHTML=`${userInputs[i].name} Required`
//         }
//         else{
//             con++;//8
//         }
//     }
//     let nameRegex=/^[A-Z]{1}[a-z]{2,8}$/
//     if (Firstname.value.length>0&&nameRegex.test(Firstname.value)==false) {
//         Firstname.nextElementSibling.innerHTML="First Name is not valid: First[A-Z] [a-z]"
//     }
//     else{
//         con++;//9
//     }
//     if (Lastname.value.length>0&&nameRegex.test(Lastname.value)==false) {
//         Lastname.nextElementSibling.innerHTML="Last Name is not valid: First[A-Z] [a-z]"
//     }
//     else{
//         con++;//10
//     }
//     if (Age.value<=0) {
//         Age.nextElementSibling.innerHTML="Age is not valid"
//     }
//     else{
//         con++//11
//     }
//     // let nameRegex=/^[A-Z]{1}[a-z]{2,8}$/
//     if (Registeras.value.length>0&&nameRegex.test(Registeras.value)==false) {
//         Registeras.nextElementSibling.innerHTML="Register As is not valid : First[A-Z] [a-z]"
//     }
//     else{
//         con++//12
//     }
//     let phoneRegex=/^01[0-9]{9}$/;
//     if (Phone.value.length>0&&phoneRegex.test(Phone.value)==false) {
//         Phone.nextElementSibling.innerHTML="Phone is not valid";
//     }
//     else{
//         con++;//13
//     }
//     let emailRegex=/^[\w.-]+@gmail\.com$/i;
//     if(Email.value.length>0&&emailRegex.test(Email.value)==false){
//         Email.nextElementSibling.innerHTML="email is not valid"
//     }
//     else{
//         con++;//14
//     }
// let passwordRegex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%?&])[A-Za-z\d@$!%?&]{8,}$/
// if (password.value.length>0&&passwordRegex.test(password.value)==false) {
//     password.nextElementSibling.innerHTML="password is not valid"
// }
// else{
//     con++;//15
// }
// if (password.value !== Confirmpassword.value) {
//     Confirmpassword.nextElementSibling.innerHTML="password and confirmpassword is not valid"
// }
// else{
//     con++;//16
// }
// if(con==16){
//     let userdata={
//         firstName:Firstname.value,
//         lastName: Lastname.value,
//         age: Age.value,
//         email: Email.value,
//         password: password.value,
//         passwordConfirm: Confirmpassword.value,
//         registerAs: "student", 
//         phone:Phone.value
//     }
//     console.log(userdata);
//     fetch("http://127.0.0.1:8000/api/v1/users/sign-up" ,{
//             method:"POST",
//             headers:{"Content-Type": "application/json"},
//             body:JSON.stringify(userdata)
//         }).then((response) => {
//             if(!response.ok){
//                 throw new Error("email or ready taken")
//             }
//             window.location.reload()
//         })
//         .catch(error=>{
//             console.log(error);
//         })
// }

// })







let Signupbtn=document.getElementById("signupbtn");
let Firstname=document.getElementById("firstname");
// console.log(Firstname , lastName , Age, Email, password, );
let Lastname=document.getElementById("lastname");
let Age=document.getElementById("age");
let Email=document.getElementById("email");
let Password=document.getElementById("password");
let Confirmpassword=document.getElementById("confirmpassword");
let Registeras=document.getElementById("registeras");

Signupbtn.addEventListener("click",function (e) {
    e.preventDefault()

let userdata={
    firstName:Firstname.value,
    lastName: Lastname.value,
    age: Age.value,
    email: Email.value,
    password: Password.value,
    passwordConfirm: Confirmpassword.value,
    registerAs: "student", 
    phone:"01024025658"
}


fetch("http://127.0.0.1:8000/api/v1/users/sign-up" ,{
    method:"POST",
    headers:{"Content-Type": "application/json"},
    body:JSON.stringify(userdata)
}).then((response) => {
    if(!response.ok){
        throw new Error("email or ready taken")
    }
    window.location.reload()
})
.catch(error=>{
    console.log(error);
})
    }
// }
)

/*/////////////////////////////////////////////////////////////////////////////log in */


let logIn = document.getElementById("logIn")
logIn.addEventListener("click" , (e)=>{
    e.preventDefault()
let logData = {
    email:document.getElementById("logInEmail").value,
    password:document.getElementById("logInPassword").value
}
console.log(logData);
fetch ("http://127.0.0.1:8000/api/v1/users/login" , {
    method:"POST",
    headers:{"Content-Type": "application/json"},
    body:JSON.stringify(logData)
}).then((response)=>{
    if(!response.ok){
        throw new Error("wrong email or password")
    }
    return response.json()
}).then((data)=>{
    console.log(data.token);
    const token =data.token
    document.cookie = `token=${token}`
    window.location.href="home.html"
   
})

})

/*log out */ 

// function logOut() {
//     console.log("hello");
//     function delete_cookie( token, path, domain ) {
//         if( get_cookie( token ) ) {
//           document.cookie = token + "=" +
//             ((path) ? ";path="+path:"")+
//             ((domain)?";domain="+domain:"") +
//             ";expires=Thu, 01 Jan 1970 00:00:01 GMT";
//         }
//       }
// }
// document.getElementById("logOut").addEventListener("click" , ()=>{
//    })

    // document.cookie = "token=; expires 01 jan 1970 00:00:01 GMT;"


/* forget pass*/

document.getElementById("forgetPass").addEventListener("click" , ()=>{
    Login.style.display="none"
    document.getElementById("forgetContainer").style.display="block"
})

document.getElementById("forgetEnter").addEventListener("click" , ()=>{
    let forgetData = {
        email:document.getElementById("forgetInput").value
    }
    fetch("http://127.0.0.1:8000/api/v1/users/forgot-password" , {
        method:"POST",
        headers:{"Content-Type": "application/json"},
        body:JSON.stringify(forgetData)
    }).then((response)=>{
        if(!response.ok){
            throw new Error("wrong")
        }
        return response.json()
    }).then((data)=>{
        console.log(data);
    })
    document.getElementById("forgetContainer").style.display="none"
    document.getElementById("enterPass").style.display="block"

})


/*FORGET PASS NEW */


document.getElementById("changePassword").addEventListener("click", (e) => {
    e.preventDefault();
    const url = document.getElementById('urlPass').value;
    const token = new URL(url).pathname.split('/').pop();
console.log(token);
    let newPass = {
        password: document.getElementById("newPassword").value,
        passwordConfirm: document.getElementById("newPasswordConfirm").value
    };
console.log(newPass);
    
     fetch(`http://127.0.0.1:8000/api/v1/users/reset-password/${token}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(newPass)
        }).then((response)=>{

            if (response.ok) {
                console.log("hello");
            }else{
                throw new Error("Something went wrong");
            }
        }).catch((er)=>{
console.log(er);
})


        // const data =  response.json();
        // console.log(data);
    } 
)