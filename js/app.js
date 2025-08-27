const element = document.querySelector("#searching__bar");
const products = document.querySelectorAll(".secounf__part--item");
const searchBar = document.querySelector(".search__bar")
const buttonBar = searchBar.querySelector("button")
// console.log(buttonBar);
const changeClass =(filter)=>{
  button.forEach((button)=>{
    if(button.dataset.filter === filter){
      button.classList.add("selected")
    }else{
      button.classList.remove("selected")
    }
  })
}
const eventHandler = (event) => {
  const searchValue = event.target.value.toLowerCase().trim();
  console.dir(searchValue);
  products.forEach((product) => {
    const name = product.children[1].innerText.toLowerCase();
    console.log(name);
    if (name.includes(searchValue)) {
      product.style.display = "block";
    } else {
      product.style.display = "none";
    }
  });
};

const buttonHandler = (event) => {
  const filter = event.target.dataset.filter;
  changeClass(filter)
  
  products.forEach((product) => {
    const category = product.dataset.category;
    if (filter === "all") {
      product.style.display = "block";
    } else {
      filter === category
      ? (product.style.display = "block")
      : (product.style.display = "none");
    }
  });
};
const button = document.querySelectorAll(".item");



const searchHadler = event => {
  const searchPrice = +event.target.parentElement.children[0].value

  products.forEach(product => {
    const productPrice = product.children[2].innerText
    const price = +productPrice.split(" ")[0]
    console.log(price);


    if(!searchPrice){
      product.style.display = "block"
    }else{
      searchPrice === price ?
      product.style.display = "block" : 
      product.style.display = "none"
    }
  })
}


    window.addEventListener("load" , ()=>{
      buttonBar.addEventListener("click" , searchHadler)
button.forEach((button) => {
  button.addEventListener("click", buttonHandler);
});
    element.addEventListener("keyup", eventHandler);

    })