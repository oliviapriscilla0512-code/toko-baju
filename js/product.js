function rupiah(number){

    return new Intl.NumberFormat(
        "id-ID",
        {
            style:"currency",
            currency:"IDR",
            maximumFractionDigits:0
        }
    ).format(number);

}




const productContainer =
document.getElementById(
    "productContainer"
);

function rupiah(number){

    return new Intl.NumberFormat(
        "id-ID",
        {
            style:"currency",
            currency:"IDR",
            maximumFractionDigits:0
        }
    ).format(number);

}


function renderProducts(data){

    productContainer.innerHTML="";

    if(data.length === 0){

        productContainer.innerHTML = `

        <div style="
        grid-column:1/-1;
        text-align:center;
        padding:50px;
        background:white;
        ">

        Produk tidak ditemukan.

        </div>

        `;

        return;

    }


    data.forEach(product => {

        productContainer.innerHTML += `

        <article class="product">

            <div class="product-image">

                <a href="detail.html?id=${product.id}"><img src="${product.image}" alt="${product.name}"></a>
            </div>


            <div class="product-info">

                <div
                class="product-name">

                    ${product.name}

                </div>


                <div class="rating">

                    ⭐ ${product.rating}

                    |

                    Terjual ${product.sold}

                </div>


                <div class="old-price">

                    ${rupiah(
                        product.oldPrice
                    )}

                </div>


                <div class="price">

                    ${rupiah(
                        product.price
                    )}

                </div>


                <button
                class="add-cart"
                onclick="
                addToCart(${product.id})
                ">

                    + Keranjang

                </button>

            </div>

        </article>

        `;

    });

}