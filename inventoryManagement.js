// Write your code here
const products=["Laptop", "Phone", "Headphones", "Monitor"]
function logFirstProduct(){
  console.log(products[0])
}
logFirstProduct()
//adding  a product to the array
function addProduct(details){
  products.push(details)
}
addProduct("Mouse")
console.log(products)

//updating a product
function updateProductName(index, newName){
    products[index]=newName;
}
updateProductName(1,"Smartphone")
console.log(products[1])
console.log(products)

//removing the last product
function removeLastProduct(){
   products.pop()
}
removeLastProduct()
console.log(products)
      



// Export the necessary parts for testing
/*module.exports = {
  logFirstProduct: typeof logFirstProduct !== 'undefined' ? logFirstProduct : undefined,
  addProduct: typeof addProduct !== 'undefined' ? addProduct : undefined,
  updateProductName: typeof updateProductName !== 'undefined' ? updateProductName : undefined,
  removeLastProduct: typeof removeLastProduct !== 'undefined' ? removeLastProduct : undefined,
  products
};
*/

