let ppp =document.cookie.split("=")[1]
console.log(ppp); 



async function fetchProfileData(){
    try{
const response = await fetch("http://127.0.0.1:8000/api/v1/users/profile" , {
    headers: {
        "Authorization": `Bearer ${ppp}`
    }
})
if(!response.ok){
    throw new Error("no data found")
}
const {data} = await response.json()
showProfileData(data.user)
return profileData
}catch(er){
    console.log(er);
    }
}
    
function showProfileData(data){    
    let  x=`
    <tr>
    <th scope="row">${data._id}</th>
    <td>${data.email}</td>
    <td>${data.firstName}</td>
    <td>${data.lastName}</td>
    <td>${data.age}</td>
    <td>${data.phone}</td>
    <td>${data.photo}</td>

    <td ><button  class="btn btn-success"><a 
        style="color: white;
        text-decoration: none;" onclick =updateProfile("${data._id}") >updata</a></button></td>
    
  </tr>
            `
    document.getElementById("profileData").innerHTML= x
    console.log(x);

}
fetchProfileData()

/*update profile*/

function updateProfile(id){
    console.log(id);
    document.getElementById("showUpdateProfile").style.display="block"
    let putURL = `http://127.0.0.1:8000/api/v1/users/profile`;
    fetch(putURL, {
      headers: {
        "Authorization": `Bearer ${ppp}`
      }
    })
    .then((response) => response.json())
    .then((data) => {
        // updataDataOfCourse(data.data.data);
        console.log({data});
        showDataToUpdateProfile(data.data.user)
    })
}

function showDataToUpdateProfile(data) {
console.log(data);
document.getElementById("firstNameProfile").value = data.firstName
document.getElementById("lastNameProfile").value = data.lastName
document.getElementById("phoneProfile").value = data.phone
document.getElementById("ageProfile").value = data.age
document.getElementById("photoProfile").files[0] = data.photo
document.getElementById("btnUpdateProfile").addEventListener("click" , function(){
    let dataToUpdataProfile = new FormData()
    dataToUpdataProfile.append('firstName',document.getElementById("firstNameProfile").value)
    dataToUpdataProfile.append('lastName',document.getElementById("lastNameProfile").value)
    dataToUpdataProfile.append('phone',document.getElementById("phoneProfile").value)
    dataToUpdataProfile.append('age',document.getElementById("ageProfile").value)
    dataToUpdataProfile.append('photo',document.getElementById("photoProfile").files[0])
    console.log(dataToUpdataProfile);
    fetch (`http://127.0.0.1:8000/api/v1/users/update-profile` , {
        method:"PATCH",
        headers: {
            "Authorization": `Bearer ${ppp}`
          },
          body:dataToUpdataProfile
    }).then(response =>{
        if(!response.ok){
            throw new Error("can't update this data")
        }else{
            // response.json()
            // getOneCourse()
            console.log("HELLO");

        }
    })

})
}
showDataToUpdateProfile()


// document.getElementById("upProfile").addEventListener("click" , ()=>{
// // e.preventDefault()
// console.log("hello");
// })