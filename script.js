/*let box=document.getElementById("box");
console.log(box);
box.innerHTML="<h1>Karthi</h1>";
box.style.backgroundColor="pink";
box.style.width="700px";
// Event Listener
function change()
{
    box.style.backgroundColor="skyblue";
}
function previous()
{
    box.style.backgroundColor="pink";
} */
let body=document.getElementsByTagName("body")[0];
console.log(body)
function Toggle()
{
    body.classList.toggle("dark")
}