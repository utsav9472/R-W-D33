let Event = document.getElementById("taskinput");
let btn = document.getElementById("btn");
let output = document.getElementById("output");
let list = document.getElementById("list")
let arr = []
btn.addEventListener("click", () => {
    let usertask = Event.value;
    arr.push(usertask);
    console.log(arr);
    display();

})

function display() {
    list.innerHTML = "";
    arr.map((data ,index) => {
        let li = document.createElement("li");
        li.innerHTML = `${data}`;
        let Delete= document.createElement("button")
        Delete.textContent="Delete"
        list.append(li);
        list.append(Delete)

        function DeleteEvent () {
            arr.splice(index ,1);
            display()
        }
        Delete.addEventListener("click",DeleteEvent)
    })
    
}
display()