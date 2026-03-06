 // dom



        // elemenrt
        // atrb
        // text
        
        console.log({document});
        // element: là các thẻ 
        // cách truy xuất các thẻ trong js
        // getElementById

        let itemElement=document.getElementById("item_01");

        console.log(itemElement);
        let elElement=document.getElementById("list");
        console.log(elElement);
        
        // getElementsByClassName()

        let listItemElement=document.getElementsByClassName("item");
        console.log(listItemElement);
        console.log(listItemElement.length);
        Array.from(listItemElement).forEach((element)=>{
            console.log(element.innerText);
            
        });
        
        // getElementByTagName
let listDivElement=document.getElementsByTagName("ul");
    console.log(listDivElement[0]);
    // querySelector/querySelectorAll

    let firstElement=document.querySelector(".item_01");
    console.log(firstElement);

    let listItemElementQuery=document.querySelectorAll("#item");
    console.log(listItemElementQuery);
    
    
    // 
    let listElement=document.getElementById("list");
    console.log(listElement.innerText);
    console.log(listElement.innerHTML);
    console.log(listElement.textContent);
    
let itemChangeElement=document.querySelectorAll("#item_01")[0];
itemChangeElement.innerText="xem phim";
console.log(itemChangeElement.classList);
itemChangeElement.classList.add("complete");
itemChangeElement.classList.remove("item_v1");
itemChangeElement.classList.toggle("item_v1");
console.log(itemChangeElement.classList.contains("delete"));

if(itemChangeElement.classList.contains("first_element")){
    itemChangeElement.classList.remove("first_element")
}else{
    itemChangeElement.classList.add("first_element")
}
// style
itemChangeElement.style.color="blue";
itemChangeElement.style.marginLeft="20px";
console.log({itemChangeElement});

console.log(itemChangeElement.parentElement);
console.log(listElement.lastElementChild);


