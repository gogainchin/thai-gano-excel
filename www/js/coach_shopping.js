//load product
$(document).ready(function () {
    localStorage.setItem("coach_cart", "");
    checkCart();
    loadProduct();
});

function detail(code)
{
    //redirect to product detail page
    //set localstorage
    localStorage.setItem("detail_page", code);
    window.location.href = "product_detail.html";
}

function redirect()
{
    window.location.href = "product.html";
}
function loadProduct()
{
    var membercode = localStorage.getItem("MemberCode");
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/loadProductCoach2/"+membercode+"",
        success: function(result){
            var data = JSON.parse(result);
            if(data['resultStatus'] == "success")
            {
                var html = '';
                for(var i = 0; i < data['data'].length; i++)
                {
                    var img_source = "";
                    if(data['data'][i]['picture'] == "" || data['data'][i]['picture'] == null)
                    {
                        img_source = "https://thailand.ganoclinic.com/storage/product/noimage.jpg";
                    }
                    else
                    {
                        img_source = "https://thailand.ganoclinic.com/storage/" + data['data'][i]['picture'];
                    }

                    html += '<div class="col-lg-6 col-md-12 col-6 mb-4">';
                    html += '  <div class="card position-relative">'; 
                    html += '    <div class="quantity-left" style="z-index: 1000;position: absolute; top: 10px; left: 10px; background-color: rgb(111 111 111); color: white; padding: 5px 10px; border-radius: 5px;">';
                    html += '    <b id="'+data['data'][i]['Product']+'_qty">'+parseInt(data['data'][i]['QtyBal'])+'  </b><span class="translatedText">in stock</span>';
                    html += '    </div>';
                    html += '    <div class="card-body">';
                    html += `      <div onclick="descriptionBox(decodeURIComponent('${encodeURIComponent(data['data'][i]['remarks'])}'));" class="card-title d-flex align-items-start justify-content-between">`;
                    html += '        <div class="avatar flex-shrink-0" style="width:100%;height: 100%;">';
                    html += '          <img src="'+img_source+'" alt="'+data['data'][i]['Product']+'" class="rounded"/>';
                    html += '        </div>';
                    html += '      </div>';
                    html += `      <span onclick="descriptionBox(decodeURIComponent('${encodeURIComponent(data['data'][i]['remarks'])}'));" class="fw-semibold d-block mb-1" style="width:100%; text-align:center;">`+data['data'][i]['Name']+`</span>`;
                    html += '      <h3 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(data['data'][i]['unitdp']).toFixed(2)+'</h3>';

                    html += '      <div style="text-align:center;width: 100%;display: flex;justify-content: center;align-items: center;flex-direction: row;flex-wrap: nowrap;">';
                    html += '        <button onclick="decreaseQty(`'+data['data'][i]['Product']+'`)" type="button" style="font-size: 13px;text-transform: uppercase;font-weight: bold;border: 1px solid #f1f1f1;padding: 6px 14px;margin-top: 5px;line-height: 16px; border-radius: 25px;color: #fff;background: #ff6961;" class="btn bg-cart">-</button>';
                    html += '        <input type="text" id="quantity_'+data['data'][i]['Product']+'" class="quantity-display" value="0" style="border: none;margin: 0 10px;width: 40px;text-align: center;" readonly>';
                    html += '        <button onclick="increaseQty(`'+data['data'][i]['Product']+'`, '+data['data'][i]['unitdp']+', `'+data['data'][i]['Name']+'`, '+data['data'][i]['unitpv']+', `'+img_source+'`)" type="button" style="font-size: 13px;text-transform: uppercase;font-weight: bold;border: 1px solid #f1f1f1;padding: 6px 14px;margin-top: 5px;line-height: 16px; border-radius: 25px;color: #fff;background: #68e168;" class="btn bg-cart">+</button>';
                    html += '      </div>';
                    
                    html += '    </div>';
                    html += '  </div>';
                    html += '</div>';
                }
                document.getElementById("product_list").innerHTML = html;
                updateTranslatedText();
            }
            else
            {
                // pending
                var html = '<div>No available product in stock. ไม่มีสินค้าในสต็อก.</div>';
                document.getElementById("product_list").innerHTML = html;
            }
        }
    });
}

function descriptionBox(remarks)
{
    if (!remarks || remarks.trim() === "") {
        remarks = "<i>No remarks available.</i>";
    }
    // Inject into modal body
    document.getElementById("remarkContent").innerHTML = remarks;

    // Show modal (Bootstrap 5)
    var remarkModal = new bootstrap.Modal(document.getElementById('remarkModal'));
    remarkModal.show();
}

function increaseQty(code, dp, name, pv, img) {

    var current_qty = document.getElementById(code + '_qty').textContent;
    var input_qty = document.getElementById(`quantity_${code}`).value;
    if(parseInt(input_qty) < parseInt(current_qty))
    {
        var qtyInput = document.getElementById(`quantity_${code}`);
        qtyInput.value = parseInt(qtyInput.value) + 1;

        addToCart(code, dp, name, pv, img);
        checkCart();
    }
    else
    {
        alert("Out of stock. สินค้าหมด.");
    }
}

function addToCart(code, unitdp, name, unitpv, img)
{
    var cart = localStorage.getItem("coach_cart");
    if(cart && cart != "[]")
    {
        //cart exist
        cart = JSON.parse(cart);
        var itemExists = false;
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].code === code) {
                // Item exists, so update the quantity
                cart[i].quantity = parseInt(cart[i].quantity) + 1;
                itemExists = true;
                break;
            }
        }

        if (!itemExists) {
            cart.push({
                "code": code,
                "quantity": 1,
                "unitdp": Number(unitdp).toFixed(2),
                "name" : name,
                "unitpv": unitpv, 
                "img" : img
            });
        }
        // Save the updated cart back to localStorage
        localStorage.setItem("coach_cart", JSON.stringify(cart));
    } 
    else 
    {   var array = [
            {
                "code" : code,
                "quantity" : 1,
                "unitdp" : Number(unitdp).toFixed(2),
                "name" : name,
                "unitpv": unitpv, 
                "img" : img
            },
        ];
        localStorage.setItem("coach_cart", JSON.stringify(array));
    }
    // alert("Product Added To Cart ! สินค้าถูกเพิ่มลงตะกร้าแล้ว !");
}

function decreaseQty(code) {
    var qtyInput = document.getElementById(`quantity_${code}`);
    if (parseInt(qtyInput.value) >= 1) {
        qtyInput.value = parseInt(qtyInput.value) - 1;
        removeFromCart(code);
        checkCart();
    }
}

function removeFromCart(code) {
    var cart = localStorage.getItem("coach_cart");
    if(cart && cart != "[]") {
        cart = JSON.parse(cart);
        for (var i = 0; i < cart.length; i++) {
            if (cart[i].code === code) {
                cart[i].quantity = parseInt(cart[i].quantity) - 1;
                if (cart[i].quantity <= 0) {
                    cart.splice(i, 1);
                }
                break;
            }
        }
        localStorage.setItem("coach_cart", JSON.stringify(cart));
    }
}



function nothing(){}

function checkCart()
{
    //check if cart is empty
    var cart = localStorage.getItem("coach_cart");
    var number = parseInt(0);
    if(cart && cart != "[]")
    {
        cart = JSON.parse(cart);
        for(var i=0; i< cart.length; i++)
        {
            number += parseInt(cart[i].quantity);
        }
        document.getElementById("cartNum").innerHTML = number;
    }
    else
    {
        document.getElementById("cartNum").innerHTML = "0";
    }
}