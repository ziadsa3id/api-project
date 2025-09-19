let tooken =document.cookie.split("=")[1]
console.log(tooken); 
// eraseCookie(tooken)

async function fetchProfileData(){
    try{
const response = await fetch("http://127.0.0.1:8000/api/v1/users/profile" , {
    headers: {
        "Authorization": `Bearer ${tooken}`
    }
})
if(!response.ok){
    throw new Error("no data found")
}
const profileData = await response.json()
return profileData
    }catch(er){
        console.log(er);
    }
}

async function profullpage() {
const {data} = await fetchProfileData()
console.log(data.user);
if(data.user.role === "admin"){
    window.location.href="admin.html"
}else{
    window.location.href="profile.html"
    
}
// showProfileData(data.user)
console.log(data.user);
}

async function getAllCourse(){
    let myUrl = await fetch("http://127.0.0.1:8000/api/v1/courses" )
    
    let respons = await myUrl.json()
    console.log(respons.data.data);
    showAllCoursesInHome(respons.data.data)
}
function showAllCoursesInHome(data){
    let y = ``
   
    data.map((id)=>{
        y+=`
       
        <div class="card mb-3" style="max-width: 540px;">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="http://127.0.0.1:8000/${id.photo}" class="img-fluid rounded-start" alt="...">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">${id.name}</h5>
              <p class="card-text">${id._id}</p>
              <p class="card-text"><small class="text-body-secondary">${id.price}</small></p>
              <button class="btn btn-primary"><a style="color: white;
              text-decoration: none;"  href="/oneCourseUser.html?idone=${id._id}"
              >Show</a></button>
            </div>
          </div>
        </div>
      </div>
   
       `
    
    })
    document.getElementById("testtoshowdata").innerHTML = y

}
getAllCourse()





let idone = window.location.href.split('=')[1]
console.log(idone);
let URLCneCourse = "http://127.0.0.1:8000/api/v1/courses/"
function getOneCourse(){
    fetch(`${URLCneCourse}/${idone}` , {
        headers:{
            "Authorization": `Bearer ${tooken}`
        }
    }).then((respons)=>respons.json())
    .then((data)=>{
        // console.log(data);
        showOneCourse(data);
    })
}
function showOneCourse(idone){
    let x =`
    <div class="card mb-3" style="max-width: 540px;">
        <div class="row g-0">
          <div class="col-md-4">
            <img src="http://127.0.0.1:8000/${idone.data.data.photo}" class="img-fluid rounded-start" alt="...">
          </div>
          <div class="col-md-8">
            <div class="card-body">
              <h5 class="card-title">${idone.data.data.name}</h5>
              <p class="card-text">${idone.data.data._id}</p>
              <p class="card-text"><small class="text-body-secondary">${idone.data.data.price}</small></p>
              <button class="btn btn-primary"><a 
              style="color: white;
              text-decoration: none;" id="putCourse" onclick=putGetDataCourse("${idone.data.data._id}") >Buy</a></button>
            </div>
          </div>
        </div>
      </div>
   `
   document.getElementById("showDataCourses").innerHTML= x
   console.log(idone.data.data._id);
   
}
getOneCourse()

function putGetDataCourse() {
  
  document.getElementById("numberCard").style.display="flex";
}


const inputs=document.querySelectorAll(".otp-bx input")
inputs.forEach((input,index)=>{
input.dataset.index=index;
input.addEventListener("paste",handleOtppaste);
input.addEventListener("keyup",handleOtp)
});
function handleOtppaste(e) {
  const data =e.clipboardData.getData("text");
  const value =data.split("");
  if(value.length === inputs.length){
    inputs.forEach((input,index)=>(input.value = value[index]));
    submit()
  }
}
function handleOtp(e){
  const input = e.target;
  let value=input.value;
  input.value="";
  input.value=value ? value[0] : "";
  let fieldIndex = input.dataset.index;
  if(value.length > 0 && fieldIndex < inputs.length -1){
    input.nextElementSibling.focus();
  }
  if (e.key === "Backspace" && fieldIndex > 0) {
    input.previousElementSibling.focus();
  }
  if( fieldIndex == inputs.length -1){
    submit()
  }
}
function submit() {
  console.log("YYEESS");
  let otp="";
  inputs.forEach((input)=>{
    otp+=input.value;
    input.disabled =true;
    input.classList.add("disabled");
  });
  console.log(otp);

  
}




/* test */ 
/* log out */ 
//  document.getElementById("logOutId").addEventListener("click" , ()=>{
//   // document.cookie = "token=; expires 01 jan 1970 00:00:01 GMT;"
//   function eraseCookie(tooken) {
//     document.cookie = tooken + '=; Max-Age=0'
// }
//   console.log("hello");
// eraseCookie()
//  })

 var url = 'https://javaguides.net/?x=шеллы';

var encoded = encodeURI(url);

console.log(encoded);