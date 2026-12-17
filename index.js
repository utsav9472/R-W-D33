let form = document.getElementById("form");

let userinput = document.getElementById("username");
// console.log(userinput);

let useremail = document.getElementById("email");
// console.log(useremail);

let gender = document.getElementById("gender");
// console.log(gender);

let btn = document.getElementById("Submit");

let Output = document.getElementById("output");

let users = []

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let userinfo = {
        Name: userinput.value,
        Email: useremail.value,
        Gender: gender.value
    }
    users.push(userinfo)
    console.log(users)
    form.reset()

    display();
})
function display() {
    Output.innerHTML = "";
    users.map((data) => {
        Output.innerHTML += ` <h2> Name :${data.Name} <br>
        Email : ${data.Email} <br> Gender : ${data.Gender}</h2>`;
    })
}
display();