renderProducts(products);


const searchInput =
document.getElementById(
    "searchInput"
);


searchInput.addEventListener(
    "input",
    function(){

        const keyword =
        this.value
        .toLowerCase()
        .trim();


        const result =
        products.filter(
            product =>
            product.name
            .toLowerCase()
            .includes(keyword)
        );


        renderProducts(result);

    }
);


function filterCategory(category){

    if(category === "Semua"){

        renderProducts(products);

        return;

    }


    const result =
    products.filter(
        product =>
        product.category === category
    );


    renderProducts(result);

}