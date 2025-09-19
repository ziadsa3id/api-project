let ayAsm =document.cookie.split("=")[1]
console.log(ayAsm); 

/* profile */ 


/*get all user */
async function getAllData(){
document.getElementById("allUsers").style.display="block"
        let myUrl = await fetch("http://127.0.0.1:8000/api/v1/users/" , {
            headers:{
                "Authorization": `Bearer ${ayAsm}`
            }
        })
        let respons = await myUrl.json()
        console.log(respons.data.data);
        showData(respons.data.data)

}
function showData(allDataOfUser){
let x =``
// let i = 0
allDataOfUser.map((id)=>{
    x+=`
    <tr>
    <th scope="row">${id._id}</th>
    <td>${id.firstName}</td>
    <td>${id.lastName}</td>
    <td>${id.phone}</td>
    <td>${id.age}</td>
    <td>${id.email}</td>
    <td><button class="btn btn-primary"><a style="color: white;
    text-decoration: none;"  href="/singleuser.html?id=${id._id}">Show</a></button></td>

  </tr>
        `
})
document.getElementById("info").innerHTML= x

}




/*get one user */

let id = window.location.href.split('=')[1]
let URL = "http://127.0.0.1:8000/api/v1/users/"
 function get(){
     fetch(`${URL}/${id}` , {
        headers:{
            "Authorization": `Bearer ${ayAsm}`
        }
     })
    .then((response)=>response.json()) 
    .then((data) => { showSingleData(data)
})   

}   
get()
function showSingleData(data){    

    let  x=`
        <tr>
        <th scope="row">${data.data.data._id}</th>
        <td>${data.data.data.firstName}</td>
        <td>${data.data.data.lastName}</td>
        <td>${data.data.data.phone}</td>
        <td>${data.data.data.age}</td>
        <td>${data.data.data.email}</td>
        <td><button class="btn btn-danger"><a 
        style="color: white;
        text-decoration: none;" id="btn-delete" btnid="${data.data.data._id}" >delete</a></button></td>
       
    
      </tr>
            `
    
    document.getElementById("info-single").innerHTML= x
    const deleteBtn = document.getElementById("btn-delete")
    deleteBtn.addEventListener("click" , (e)=>{
        
        const id = e.target.getAttribute("btnid")
        
        console.log(id);
        deleteUser(id)
    })
}



/*delete one user */


function deleteUser(id) {
    let deleteURL = `http://127.0.0.1:8000/api/v1/users/${id}`;
    fetch(deleteURL, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${ayAsm}`
      }
    })
    .then((response) => response.json())
    window.location.reload()
    .then((data) => {
      console.log(data);
    })
    
}
/* get one course*/
let idone = window.location.href.split('=')[1]
console.log(idone);
let URLCneCourse = "http://127.0.0.1:8000/api/v1/courses/"
function getOneCourse(){
    fetch(`${URLCneCourse}/${idone}` , {
        headers:{
            "Authorization": `Bearer ${ayAsm}`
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
              <button class="btn btn-danger"><a 
              style="color: white;
              text-decoration: none;" id="deleteCourse" btnid="${idone.data.data._id}" >delete</a></button>
              <button class="btn btn-primary"><a 
              style="color: white;
              text-decoration: none;" id="putCourse" onclick=putGetDataCourse("${idone.data.data._id}") >updata</a></button>
            </div>
          </div>
        </div>
      </div>
   `
   document.getElementById("showDataCourses").innerHTML= x
   console.log(idone.data.data._id);
    let deleteCourse =document.getElementById("deleteCourse")
    deleteCourse.addEventListener("click" , (e)=>{
        let id = e.target.getAttribute("btnid")
        console.log(id);
        deleteCourses(id)
    })
}
getOneCourse()



/* updata data of course */ 

function putGetDataCourse(id){
    document.getElementById("ShowCreateCourse").style.display="block"
    console.log(id);
    let putURL = `http://127.0.0.1:8000/api/v1/courses/${id}`;
    fetch(putURL, {
      headers: {
        "Authorization": `Bearer ${ayAsm}`
      }
    })
    .then((response) => response.json())
    .then((data) => {
        updataDataOfCourse(data.data.data);
    })
    
}

function updataDataOfCourse(data) {
    console.log(data);
    document.getElementById("nameCourse").value = data.name
    document.getElementById("descriptionCourse").value = data.description
    document.getElementById("summaryCourse").value = data.summary
    document.getElementById("photoCourse").files[0] = data.photo
    document.getElementById("priceCourse").value = data.price
    document.getElementById("btnUpdataData").addEventListener("click" , function(){
        let dataToUpdataCourse = new FormData()
        dataToUpdataCourse.append('name',document.getElementById("nameCourse").value)
        dataToUpdataCourse.append('description',document.getElementById("descriptionCourse").value)
        dataToUpdataCourse.append('summary',document.getElementById("summaryCourse").value)
        dataToUpdataCourse.append('photo',document.getElementById("photoCourse").files[0])
        dataToUpdataCourse.append('price',document.getElementById("priceCourse").value)
        console.log(dataToUpdataCourse);

        fetch (`http://127.0.0.1:8000/api/v1/courses/${data._id}` , {
            method:"PATCH",
            headers: {
                "Authorization": `Bearer ${ayAsm}`
              },
              body:dataToUpdataCourse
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

/*delete course */ 
function deleteCourses(id) {
    let deleteURL = `http://127.0.0.1:8000/api/v1/courses/${id}`;
    fetch(deleteURL, {
      method: "DELETE",
      headers: {
        "Authorization": `Bearer ${ayAsm}`
      }
    })
    .then((response) => response.json())
    window.location.reload()
    .then((data) => {
      console.log(data);
    })
    
}



/* create user */
document.getElementById("createUserData").addEventListener("click" , ()=> {
    document.getElementById("ShowCreateUser").style.display="block"
})


document.getElementById("btnCreateUser").addEventListener("click" , async(e)=>{
    e.preventDefault()
    let Firstname=document.getElementById("createFirstName");
let Lastname=document.getElementById("createLastName");
let Age=Number(document.getElementById("createAge").value);
let Email=document.getElementById("createEmail");
let Password=document.getElementById("createPassword");
let Confirmpassword=document.getElementById("createPasswordConfirm");
let role = document.getElementById("createRole")
    let createUsers = {
        firstName:Firstname.value ,
        lastName:Lastname.value  ,
        age:Age ,
        email:Email.value ,
        password:Password.value ,
        passwordConfirm:Confirmpassword.value ,
        role:role.value ,
    }

    try{
        let respons = await fetch("http://127.0.0.1:8000/api/v1/users/",{
            method:"POST",
            headers:{
                        'Content-Type':'application/json' , 
                        "Authorization": `Bearer ${ayAsm}`
                    }, 
            body: JSON.stringify(createUsers)

        } )
        let data = respons.json()
        console.log(data);

    }catch(er){
        console.log(er);
    }
})



  /*//////////////////////////////////////////////////////////////////////////////get all course */ 
  async function getAllCourse(){
    document.getElementById("getCourses").style.display="block"
    let myUrl = await fetch("http://127.0.0.1:8000/api/v1/courses" , {
        headers:{
            "Authorization": `Bearer ${ayAsm}`
        }
    })
    let respons = await myUrl.json()
    console.log(respons.data.data);
    showAllCourses(respons.data.data)
    showAllCoursesInHome(respons.data.data)
    // showData(respons.data.data)
}

async function getAllCourse(){
    // document.getElementById("getCourses").style.display="block"
    let myUrl = await fetch("http://127.0.0.1:8000/api/v1/courses" , {
        headers:{
            "Authorization": `Bearer ${ayAsm}`
        }
    })
    let respons = await myUrl.json()
    console.log(respons.data.data);
    showAllCourses(respons.data.data)
    // showAllCoursesInHome(respons.data.data)
    // showData(respons.data.data)
}

function showAllCourses(allCourses){
    let x =``
    let y = ``
   
    allCourses.map((id)=>{
        x+=`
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
              text-decoration: none;"  href="/oneCourse.html?idone=${id._id}"
              >Show</a></button>
            </div>
          </div>
        </div>
      </div>
       `
    
    })
    document.getElementById("getAllCourse").innerHTML= x
    document.getElementById("testtoshowdata").innerHTML = y
    }
    function showAllCoursesInHome(homeCourse){
        let x =``
        // let i = 0
        homeCourse.map((id)=>{
            x+=`
         
          <div class="card">
          <img src="http://127.0.0.1:8000/${id.photo}" width="200px" height="200px" class="card-img-top" alt="...">
          <div class="card-body">
            <h5 class="card-title">${id.name}</h5>
            <p class="card-text">${id._id}</p>
            <a href="#" class="btn btn-primary">${id.price}</a>
          </div>
    
    
    </div>
    
           `
        //    console.log(x);
        })
        document.getElementById("getAllShow").innerHTML= x
        
        }

 /*create course */ 

 document.getElementById("btnShowCreateCourse").addEventListener("click" , ()=>{
document.getElementById("ShowCreateCourse").style.display="block"
 })


document.getElementById("btnCreateCourse").addEventListener("click" , ()=>{
    let dataToCreate = new FormData()
    dataToCreate.append('name',document.getElementById("nameCourse").value)
    dataToCreate.append('description',document.getElementById("descriptionCourse").value)
    dataToCreate.append('summary',document.getElementById("summaryCourse").value)
    dataToCreate.append('photo',document.getElementById("photoCourse").files[0])
    dataToCreate.append('price',document.getElementById("priceCourse").value)
    console.log(dataToCreate);
    fetch("http://127.0.0.1:8000/api/v1/courses" , {
        method:"POST",
        headers:{
            "Authorization": `Bearer ${ayAsm}`
        },
        body:dataToCreate
    }).then((response) => {
        if(!response.ok){
            throw new Error("email or ready taken")
        }
    })
    .catch(error=>{
        console.log(error);
    })
})


 /*log out */ 
//  let logOut = document.getElementById("logOut")
//  logOut.addEventListener("click" , ()=>{
//      console.log("j");
//  delete token
//  })

// function showProfile(){
  
// }
// showProfile()