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
    localStorage.setItem("coach_cart", "");
    localStorage.setItem("COACH_ORDER", "");
    localStorage.setItem("order_coach_detail_filter", datetime);
    window.location.href = "shopping_coach_order_detail.html";
}

function redirect()
{
    window.location.href = "coach_shopping.html";
}
function refresh()
{
    window.location.href = "coach_cart.html";
}

function detail(code)
{
    //redirect to product detail page
    //set localstorage
    localStorage.setItem("detail_page", code);
    window.location.href = "product_detail.html";
}

function addMemberCharge()
{
    var cart = localStorage.getItem('coach_cart');

    cart = JSON.parse(cart);
    var itemExists = false;
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === "APPMEM") {
            // itemExists = true;
            //should remove and re add
            cart.splice(i, 1);
            break;
            
        }
    }

    if (!itemExists) {
        cart.push({
            "code": "APPMEM",
            "quantity": 1,
            "unitdp": "300.00", 
            "name" : "Starter Kit (app)",
            "image": "https://thailand.ganoclinic.com/storage/product/noimage.jpg", 
            "unitpv": "0", 
            "unitbv": "0"

        });

    }

    // Save the updated cart back to localStorage
    localStorage.setItem("coach_cart", JSON.stringify(cart));
}

function loadCart()
{
    //check if membership fee added
    addMemberCharge();

    var cart = localStorage.getItem("coach_cart");
    if(cart && cart != "[]")
    {
        cart = JSON.parse(cart);
        var html = '';
        var total = 0;

        var total_pv = 0;
        for(var i=0; i < cart.length; i++)
        {
            total += Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity);
            total_pv += Number(cart[i].unitpv) * parseInt(cart[i].quantity);
            
            if(cart[i]['code'] == "APPMEM" || cart[i]['code'] == "APPSC")
            {
                html += '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
                html += '<span>'+cart[i].name+'</span>';
                html += '<span style="font-weight: bold;text-align: right;">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</span>';
                html += '</div>';
            }
            else
            {
                html += '<div style="padding:10px;margin-bottom: 20px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1.5fr 1fr 1fr;grid-gap: 50px;align-items: center;justify-items: center;">';
                html += '<div style="text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;">';
                html += '<img style="width:100%; height:100%;" src="'+cart[i].img+'"></img>';
                html += '<span>'+cart[i].name+'</span></div></a>';
                html += '<input type="text" readonly style="margin: 0 10px;width: 40px;text-align: center;border: none;border:none;" value="'+cart[i].quantity+'"></input>';
                html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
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
    //load personal info
    var html = '';
    // html += '<div style="row-gap: 10px; padding: 14px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
    
    html += '<div style="position: relative; row-gap: 10px; padding: 14px; box-shadow: 10px 10px #e7d8d8; border: 0.5px solid #c9b5b5; display: grid; grid-template-columns: 1fr 1fr; align-items: center;">';

    html += '<div>';
    html += '<span class="translatedText">Name</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" id="name"></input>';

    html += '<div>';
    html += '<span class="translatedText">Card No</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" id="cardno"></input>';
    
    html += '<span class="translatedText">E-mail</span>';
    html += '<input type="email" value="" id="email"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" id="mobile"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile 2</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" id="mobile2"></input>';

    html += '<span class="translatedText">Bank Name</span>';
    html += '<input type="text" value="" id="bank_name"></input>';

    html += '<span class="translatedText">Bank Account</span>';
    html += '<input type="text" value="" id="bank_acc"></input>';


    html += '</div>';
    document.getElementById("personal_info").innerHTML = html;
}

function loadPaymentMethod()
{
    // grid-template-columns change to 1fr 1fr if want to add new payment method
    var html = '<div style="padding: 10px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr;justify-items: center;">';
    html += '<b style="width: 100%;text-align: center;"><u>Bank Account Details รายละเอียดบัญชีธนาคาร</u></b><br>';
    html += '<p style="width: 100%;text-align: center;">ชื่อธนาคาร : Bangkok Bank</p>';
    html += '<p style="width: 100%;text-align: center;">เลขบัญชี : 129-5-12256-6</p>';
    html += '<p style="width: 100%;text-align: center;">ชื่อบัญชี : บจ.กาโนเอ็กเซล เอ็นเตอร์ไพรส์ (ประเทศไทย) จำกัด</p>';
    html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="bank_in" name="payment_method" checked> <span class="translatedText">Bank In</span></label>';
    // html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="ewallet" name="payment_method" disabled> <span class="translatedText">E-Wallet</span></label>';
    html += '<div id="bank_qrcode" style="width: 100%;padding: 10px;text-align: center;"></div>';
    html += '</div>';
    document.getElementById("payment_method").innerHTML = html;

    //load QR CODE
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/getBankQR",
        success: function(result){
            var data = JSON.parse(result);
            if(data['resultStatus'] == "success")
            {
                var html = '<img style="'+data['style']+'" src="'+data['url']+'"></img>';
                document.getElementById("bank_qrcode").innerHTML = html;

            }
            else
            {
                //do nothing
            }

        }
    });

}

function loadCheckoutButton()
{
    var html = '';
    html += '<div style="gap:2px;text-align:center;width:100%;display: flex;flex-direction: column;">';
    html += '<button style="font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: #696cff;background: #fefeff;padding: 15px 20px;" onclick="checkout()"><span class="translatedText">Pay</span></button>';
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
    var cart = localStorage.getItem("coach_cart");
    //cart exist
    cart = JSON.parse(cart);
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === code) {
            cart.splice(i, 1);
            break;
        }
    }
    // Save the updated cart back to localStorage
    localStorage.setItem("coach_cart", JSON.stringify(cart));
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
    var cardno = document.getElementById("cardno").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var mobile2 = document.getElementById("mobile2").value;
    var bank_acc = document.getElementById("bank_acc").value;
    var bank_name = document.getElementById("bank_name").value;

    if(name == "" || (cardno == "" || cardno.length != 13 || !/^\d+$/.test(cardno)) || mobile == "" || mobile2 == "")
    {
        alert("Please fill in all correct details ! กรุณากรอกรายละเอียดให้ครบถ้วน !");
        return false;
    }
    else
    {
        showLoading();
        // return false;
    }

    //preapare array, get and pass all details to ajax backend
    var cart = localStorage.getItem("coach_cart");
    var array = 
    {
        "cart" : JSON.parse(cart),
        "coach_membercode" : localStorage.getItem("MemberCode"),
        "coach_id" : localStorage.getItem("ID"),
        "stockist_code" : localStorage.getItem("MemberCode"),
        "isRegister" : "1",
        "name" : name,
        "cardno" : cardno,
        "email" : email,
        "mobile" : mobile,
        "mobile2" : mobile2,
        "bank_name" : bank_name,
        "bank_acc" : bank_acc
    };
    localStorage.setItem("COACH_ORDER", JSON.stringify(array));

    $.ajax({
        type: "POST",
        url: "https://thailand.ganoclinic.com/api/placeCoachOrder2",
        data: {data : JSON.stringify(array)},
        success: function(result){
            var data = JSON.parse(result);
            if(data['resultStatus'] == "success")
            {
                hideLoading();

                //bank in slip, redirect to order detail for slip upload
                alert("Order placed successfully. Kindly complete payment and upload the bank slip. สั่งซื้อเรียบร้อยแล้ว กรุณาชำระเงินให้ครบถ้วนและอัพโหลดสลิปธนาคาร");
                redirect_to_order(data['datetime']);
                
            }
            else
            {
                hideLoading();
                alert(data['message']);
            }
        }

    });
}
