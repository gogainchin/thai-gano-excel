//get localstorage and prompt info
var product_code = localStorage.getItem("detail_page");
checkCart();

//use ajax to get product detail
$.ajax({
    type: "GET",
    url: "https://thailand.ganoclinic.com/api/findProduct/"+product_code+"",
    // data: {category_id : category},
    success: function(result){
        var data = JSON.parse(result);
        console.log(data);
        if(data['resultStatus'] == "success")
        {
            var img_source = "";
            if(data['data'][0]['picture'] == "" || data['data'][0]['picture'] == null)
            {
                img_source = "https://thailand.ganoclinic.com/storage/product/noimage.jpg";
            }
            else
            {
                img_source = "https://thailand.ganoclinic.com/storage/" + data['data'][0]['picture'];
            }
            var html = '<div style="display: flex;text-align: center;flex-direction: column;padding: 10px;gap: 10px;align-items: center;justify-content: center;">';
            html += '<img style="width:80%; height:80%;" src="'+img_source+'"></img>';
            html += '<p style="font-weight:bold;font-size: 20px;">'+data['data'][0]['description']+'</p>';
            html += '</div>';
            html += '<div style="padding:10px;">'+data['data'][0]['remarks']+'</div>';
            html += '<div style="gap:2px;text-align:center;width:100%;display: flex;flex-direction: column;"><button style="font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #f1f1f1;margin-top: 5px;line-height: 16px;border-radius: 25px;color: #fff;background: #696cff;padding: 15px 20px;" onclick="addToCart(`'+data['data'][0]['code']+'`, `'+Number(data['data'][0]['unitdp']).toFixed(2)+'`, `'+data['data'][0]['description']+'`, `'+img_source+'`, `'+Number(data['data'][0]['unitpv']).toFixed(2)+'`, `'+Number(data['data'][0]['unitbv']).toFixed(2)+'`)"><span class="translatedText">Add To Cart</span></button>';
            html += '<button style="font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: #696cff;background: #fefeff;padding: 15px 20px;" onclick="redirect(`'+data['data'][0]['code']+'`, `'+Number(data['data'][0]['unitdp']).toFixed(2)+'`, `'+data['data'][0]['description']+'`, `'+img_source+'`, `'+Number(data['data'][0]['unitpv']).toFixed(2)+'`, `'+Number(data['data'][0]['unitbv']).toFixed(2)+'`)"><span class="translatedText">Checkout</span></button>';
            html += '</div>';
            document.getElementById("product_detail").innerHTML = html;
            updateTranslatedText();
        }
        else
        {
            window.location.href = "product.html";
        }
    }

});

function checkCart()
{
    //check if cart is empty
    var cart = localStorage.getItem("cart");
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

function nothing(){}
function redirect(code, unitdp, name, image, unitpv, unitbv)
{
    addToCart(code, unitdp, name, image, unitpv, unitbv);
    window.location.href = "cart.html";
}
function addToCart(code, unitdp, name, image, unitpv, unitbv)
{
    var cart = localStorage.getItem("cart");
    if(cart)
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
                "unitdp": unitdp,
                "name" : name,
                "image": image, 
                "unitpv": unitpv, 
                "unitbv": unitbv
            });
        }

        // Save the updated cart back to localStorage
        localStorage.setItem("cart", JSON.stringify(cart));
    } 
    else 
    {   var array = [
            {
                "code" : code,
                "quantity" : 1,
                "unitdp" : unitdp,
                "name" : name,
                "image": image, 
                "unitpv": unitpv, 
                "unitbv": unitbv
            },
        ];
        localStorage.setItem("cart", JSON.stringify(array));
    }
    checkCart();
    navigator.notification.alert(
        'Product Added To Cart ! สินค้าถูกเพิ่มลงตะกร้าแล้ว !',  // message
        nothing,         // callback
        'Product Added เพิ่มผลิตภัณฑ์แล้ว',            // title
        'Ok'                  // buttonName
    );
}