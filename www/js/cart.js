//load the cart and check
window.addEventListener('load', function () {
    loadCart();
    loadInfo();
    loadPaymentMethod();
    loadCheckoutButton();
    updateTranslatedText();
});

function nothing()
{
}

function redirect_to_order(datetime)
{
    localStorage.setItem("cart", "");
    localStorage.setItem("ORDER", "");
    localStorage.setItem("order_detail_filter", datetime);
    window.location.href = "shopping_order_detail.html";
}

function redirect()
{
    window.location.href = "product.html";
}
function refresh()
{
    window.location.href = "cart.html";
}

function detail(code)
{
    //redirect to product detail page
    //set localstorage
    localStorage.setItem("detail_page", code);
    window.location.href = "product_detail.html";
}

function addServiceCharge()
{
    var cart = localStorage.getItem('cart');

    cart = JSON.parse(cart);
    var itemExists = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === "APPSC") {
            // itemExists = true;
            //should remove and re add
            cart.splice(i, 1);
            break;
            
        }
    }

    if (!itemExists) {
        cart.push({
            "code": "APPSC",
            "quantity": 1,
            "unitdp": "20.00", 
            "name" : "Service Charge ค่าธรรมเนียม",
            "image": "https://thailand.ganoclinic.com/storage/product/noimage.jpg", 
            "unitpv": "0", 
            "unitbv": "0"

        });

    }

    // Save the updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
}


function loadCart()
{
    addServiceCharge();

    var cart = localStorage.getItem("cart");
    if(cart && cart != "[]")
    {
        cart = JSON.parse(cart);
        var html = '';
        var total = 0;
        if(cart.length == 1)
        {
            //check if the only product is APPSC
            if(cart[0].code == "APPSC")
            {
                localStorage.removeItem("cart");
                navigator.notification.alert(
                    'Cart is Empty ! รถเข็นว่างเปล่า !',  // message
                    redirect,         // callback
                    'Cart is Empty ! รถเข็นว่างเปล่า !',            // title
                    'Ok'                  // buttonName
                );
            }
            else
            {}
        }
        var total_pv = 0;
        for(var i=0; i < cart.length; i++)
        {
            total += Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity);
            total_pv += Number(cart[i].unitpv) * parseInt(cart[i].quantity);
            if(cart[i].code == "APPSC")
            {

                html += '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
                html += '<span>'+cart[i].name+'</span>';
                html += '<span style="font-weight: bold;text-align: right;">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</span>';
                html += '</div>';
            
            }
            else
            {
                html += '<div style="padding:10px;margin-bottom: 20px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1.5fr 1fr 1fr;grid-gap: 50px;align-items: center;justify-items: center;">';
                html += '<div onclick="detail(`'+cart[i].code+'`)" style="cursor:pointer;text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;"><img style="width:100%; height:100%;" src="'+cart[i].image+'"></img><span>'+cart[i].name+'</span></div></a>';
                html += '<select onchange="updateQuantity(this.id, this.value, '+cart[i].quantity+')" id="'+cart[i].code+'">';
                for(var c=1; c<=20; c++)
                {
                    if(c == cart[i].quantity)
                    {
                        html += '<option selected value='+c+'>'+c+'</option>';
                    }
                    else
                    {
                        html += '<option value='+c+'>'+c+'</option>';
                    }
                }
                html += '</select>';
                html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><button onclick="removeCart(`'+cart[i].code+'`)" style="position: absolute;top: -5px;right: -10px;text-decoration: none;border: none;background: none;" title="Remove Item"><i style="font-size: 15pt;color: red;" class="bx bx-x"></i></button><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
                html += '</div>';
            }
        }
        document.getElementById("cart_list").innerHTML = html;
        // cart_total
        var html2 = '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr 1fr;align-items: center;">';
        html2 += '<span class="translatedText">Total</span>';
        html2 += '<span style="font-weight: bold;text-align: center;">'+total_pv+'</span>';
        html2 += '<span style="font-weight: bold;text-align: right;">฿'+total+'</span>';
        html2 += '</div>';
        localStorage.setItem("total", total);
        document.getElementById("cart_total").innerHTML = html2;
        
    }
    else
    {
        navigator.notification.alert(
            'Cart is Empty ! รถเข็นว่างเปล่า !',  // message
            redirect,         // callback
            'Cart is Empty ! รถเข็นว่างเปล่า !',            // title
            'Ok'                  // buttonName
        );
    }
}

function loadInfo()
{
    var name = localStorage.getItem("Name") && localStorage.getItem("Name") != 'null' ? localStorage.getItem("Name") : "" ;
    var email = localStorage.getItem("Mail") && localStorage.getItem("Mail") != 'null' ? localStorage.getItem("Mail") : "" ;
    var mobile = localStorage.getItem("Mobile") && localStorage.getItem("Mobile") != 'null' ? localStorage.getItem("Mobile") : "" ;
    var hometel = localStorage.getItem("HomeTel") && localStorage.getItem("HomeTel") != 'null' ? localStorage.getItem("HomeTel") : "" ;

    //load personal info
    var html = '<div style="row-gap: 10px; padding: 14px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
    html += '<div>';
    html += '<span class="translatedText">Name</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="'+name+'" id="name"></input>';
    html += '<span class="translatedText">E-mail</span>';
    html += '<input type="email" value="'+email+'" id="email"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="'+mobile+'" id="mobile"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile 2</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="'+hometel+'" id="mobile2"></input>';
    html += '<div>';
    html += '<span class="translatedText">Shipping Address</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<div id="address_section" style="display: flex;row-gap: 10px;flex-direction: column;"></div>';
    html += '</div>';
    document.getElementById("personal_info").innerHTML = html;
    pumpAddressSection();
}

function pumpAddressSection()
{
    var shipping_address1 = localStorage.getItem("shipping_address1");
    var shipping_address2 = localStorage.getItem("shipping_address2");
    if(shipping_address1 == "" || shipping_address1 == "NULL" || shipping_address1 == null)
    {
        alert("Shipping address was not set up properly. Please set up before proceed. ที่อยู่สำหรับจัดส่งไม่ได้ตั้งค่าอย่างถูกต้อง กรุณาตั้งค่าก่อนดำเนินการต่อ");
        window.location.href = "shipping_address.html";
        return;
    }else{}

    if(shipping_address2 != "" && shipping_address2 != "NULL" && shipping_address2 != null)
    {
        var html = '';
        html += '<div style="display: flex; align-items: center;">';
        html += '<input type="radio" checked id="address1" name="shipping_address" value="'+shipping_address1+'">';
        html += '<label for="address1" style="margin-left: 10px;">'+shipping_address1+'</label>';
        html += '</div>';

        html += '<div style="display: flex; align-items: center;">';
        html += '<input type="radio" id="address2" name="shipping_address" value="'+shipping_address2+'">';
        html += '<label for="address2" style="margin-left: 10px;">'+shipping_address2+'</label>';
        html += '</div>';

        html += '</div>';
    }
    else
    {
        var html = '';
        html += '<div style="display: flex; align-items: center;">';
        html += '<input type="radio" id="address1" name="shipping_address" checked value="'+shipping_address1+'">';
        html += '<label for="address1" style="margin-left: 10px;">'+shipping_address1+'</label>';
        html += '</div>';
    }
    document.getElementById("address_section").innerHTML = html;
}

function loadPaymentMethod()
{
    // grid-template-columns change to 1fr 1fr if want to add new payment method
    var html = '<div style="padding: 10px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr;justify-items: center;">';
    // html += '<b style="width: 100%;text-align: center;"><u>Bank Account Details รายละเอียดบัญชีธนาคาร</u></b><br>';
    // html += '<p style="width: 100%;text-align: center;">ชื่อธนาคาร : Bangkok Bank</p>';
    // html += '<p style="width: 100%;text-align: center;">เลขบัญชี : 129-5-12256-6</p>';
    // html += '<p style="width: 100%;text-align: center;">ชื่อบัญชี : บจ.กาโนเอ็กเซล เอ็นเตอร์ไพรส์ (ประเทศไทย) จำกัด</p>';
    html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="bank_in" name="payment_method" checked> <span class="translatedText">Bank In</span></label>';
    // html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="ewallet" name="payment_method" disabled> <span class="translatedText">E-Wallet</span></label>';
    // html += '<div id="bank_qrcode" style="width: 100%;padding: 10px;text-align: center;"></div>';
    // html += '</div>';
    document.getElementById("payment_method").innerHTML = html;

    //load QR CODE
    // $.ajax({
    //     type: "GET",
    //     url: "https://thailand.ganoclinic.com/api/getBankQR",
    //     success: function(result){
    //         var data = JSON.parse(result);
    //         if(data['resultStatus'] == "success")
    //         {
    //             var html = '<img style="'+data['style']+'" src="'+data['url']+'"></img>';
    //             document.getElementById("bank_qrcode").innerHTML = html;

    //         }
    //         else
    //         {
    //             //do nothing
    //         }

    //     }
    // });

}

function loadCheckoutButton()
{
    var html = '';
    html += '<div style="gap:2px;text-align:center;width:100%;display: flex;flex-direction: column;">';
    html += '<button style="font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: #696cff;background: #fefeff;padding: 15px 20px;" onclick="checkout()"><span class="translatedText">Pay</span></button>';
    html += '<button style="font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: white;background: #7578ff;padding: 15px 20px;" onclick="redirect()"><span class="translatedText">Continue Order</span></button>';
    html += '</div>';
    document.getElementById("checkout_button").innerHTML = html;
}

function updateQuantity(code, value, current_value)
{
    var cart = localStorage.getItem("cart");

    //cart exist
    cart = JSON.parse(cart);
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === code) {
            // Item exists, so update the quantity
            cart[i].quantity = parseInt(value);
            break;
        }
    }
    // Save the updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    refresh();
}
function removeCart(code)
{
    var cart = localStorage.getItem("cart");
    //cart exist
    cart = JSON.parse(cart);
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === code) {
            cart.splice(i, 1);
            break;
        }
    }
    // Save the updated cart back to localStorage
    localStorage.setItem("cart", JSON.stringify(cart));
    refresh();
}

function showLoading() {
    // Show the loading overlay
    document.getElementById('loading-overlay').style.display = 'flex';
    
    // Simulate a delay (replace with actual logic like an API call)
    // setTimeout(hideLoading, 3000); // Hide after 3 seconds
}

function hideLoading() {
    // Hide the loading overlay
    document.getElementById('loading-overlay').style.display = 'none';
}

function checkout()
{
    //should pop up a modal

    //check if info filled and payment method checked
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var mobile2 = document.getElementById("mobile2").value;
    var shipping_address = document.querySelector('input[name="shipping_address"]:checked').value;
    var payment_method = document.getElementById("payment_method2").value;

    if(name == "" || mobile == "" || mobile2 == "" || address1 == "" || payment_method == "")
    {
        navigator.notification.alert(
            'Please fill in all correct details ! กรุณากรอกรายละเอียดให้ครบถ้วน !',  // message
            nothing,         // callback
            'Missing Details ! รายละเอียดหายไป !',            // title
            'Ok'                  // buttonName
        );
        return false;
    }
    else
    {
        showLoading();
    }

    //preapare array, get and pass all details to ajax backend
    var cart = localStorage.getItem("cart");
    var array = 
    {
        "cart" : JSON.parse(cart),
        "member_id" : localStorage.getItem("ID"),
        "member_name" : localStorage.getItem("Name"),
        "member_code" : localStorage.getItem("MemberCode"),
        "sponsor_id" : localStorage.getItem("SponsorID"),
        "upline_id" : localStorage.getItem("UplineID"),
        "stockist_code" : localStorage.getItem("StockistCode"),
        "rank_level" : localStorage.getItem("RankLevel"),
        "shipping_name" : name,
        "shipping_email" : email,
        "shipping_mobile" : mobile,
        "shipping_mobile2" : mobile2,
        "shipping_address1" : shipping_address,
        "payment_method" : payment_method,
    };
    localStorage.setItem("ORDER", JSON.stringify(array));

    $.ajax({
        type: "POST",
        url: "https://thailand.ganoclinic.com/api/placeOrder",
        data: {data : JSON.stringify(array), version : "37"},
        success: function(result){
            var data = JSON.parse(result);
            if(data['resultStatus'] == "success")
            {
                hideLoading();
                // $('.loader').modal('hide');
                if(data['payment_method'] == "ewallet")
                {
                    //go payment success page
                }
                else
                {
                    //bank in slip, redirect to order detail for slip upload
                    alert("Order placed successfully. Kindly complete payment and upload the bank slip. สั่งซื้อเรียบร้อยแล้ว กรุณาชำระเงินให้ครบถ้วนและอัพโหลดสลิปธนาคาร");
                    redirect_to_order(data['datetime']);
                }
            }
            else
            {
                hideLoading();
                alert(data['message']);
            }
        }

    });
}
