let name = prompt("Bạn tên là: ");
let hour = new Date().getHours();
if(hour < 12) 
{
    document.body.innerHTML = `Good morning, ${name}!`;
}
else if(hour < 18) 
{
    document.body.innerHTML = `Good afternoon, ${name}!`;
}
else
{
    document.body.innerHTML= `Good evening, ${name}!`;
}
