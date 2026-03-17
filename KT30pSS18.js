//hiển thị sản phẩm
let products = [];
function renderProduct(){
    let list = document.getElementById("product-list");
    list.innerHTML = "";    
    products.forEach(product => {
        list.innerHTML += `
            <li>
                ID: ${product.id}
                Name: ${product.name}
                Price: ${product.price}
            </li>
        `;
    });
}
//thêm sản phẩm
function addProduct(){
    let newProduct = {
        id: Date.now(),
        name:newname,
        price: newprice
    }
    id = document.getElementById("product-code").value.trim();
    newname = document.getElementById("product-name").value.trim();
    newprice = document.getElementById("product-price").value.trim();

    products.unshift(newProduct);
    renderProduct();
}