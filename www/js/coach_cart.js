//load the cart and check
window.addEventListener('load', function () {
    loadCart();
    loadInfo();
    loadLineSetup();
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

function loadLineSetup()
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
}

function detail(code)
{
    //redirect to product detail page
    //set localstorage
    localStorage.setItem("detail_page", code);
    window.location.href = "product_detail.html";
}

function removeMemberCharge()
{
    var cart = localStorage.getItem('coach_cart');

    cart = JSON.parse(cart);
    for (var i = 0; i < cart.length; i++) {
        if (cart[i].code === "APPMEM") {
            // itemExists = true;
            //should remove
            cart.splice(i, 1);
            break;
            
        }
    }
    // Save the updated cart back to localStorage
    localStorage.setItem("coach_cart", JSON.stringify(cart));
}


function loadCart()
{
    removeMemberCharge();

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

            html += '<div style="padding:10px;margin-bottom: 20px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1.5fr 1fr 1fr;grid-gap: 50px;align-items: center;justify-items: center;">';
            html += '<div style="text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;"><img style="width:100%; height:100%;" src="'+cart[i].img+'"></img><span>'+cart[i].name+'</span></div></a>';

            html += '<input type="text" readonly style="margin: 0 10px;width: 40px;text-align: center;border: none;border:none;" value="'+cart[i].quantity+'"></input>';
            html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><button onclick="removeCart(`'+cart[i].code+'`)" style="position: absolute;top: -5px;right: -10px;text-decoration: none;border: none;background: none;" title="Remove Item"><i style="font-size: 15pt;color: red;" class="bx bx-x"></i></button><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
            html += '</div>';
            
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

function goRegister()
{
    window.location.href = 'coach_cart_register.html';
}

function loadInfo()
{
    //load personal info
    var html = '';
    // html += '<div style="row-gap: 10px; padding: 14px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
    
    html += '<div style="position: relative; row-gap: 10px; padding: 14px; box-shadow: 10px 10px #e7d8d8; border: 0.5px solid #c9b5b5; display: grid; grid-template-columns: 1fr 1fr; align-items: center;">';

    html += '<div onclick="goRegister()" style="position: absolute;top: -32px;right: -5px;background-color: #fefeff;padding: 7px;color: #696cff;font-weight: bold;border: 1px solid #a5a7fd;box-shadow: 2px 2px #e7d8d8;">';
    html += '<span class="translatedText">Register New Member</span>';
    html += '</div>';

    html += '<div style="display: flex; align-items: center;">';
    html += '<input type="radio" id="self" name="identity" value="1">';
    html += '<label for="self" class="translatedText" style="margin-left: 10px;">Self</label>';
    html += '</div>';

    html += '<div style="display: flex; align-items: center;">';
    html += '<input type="radio" id="other" name="identity" value="2">';
    html += '<label for="other" class="translatedText" style="margin-left: 10px;">Other Member</label>';
    html += '</div>';

    html += '<div>';
    html += '<span class="translatedText">Member Code</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" readonly id="membercode"></input>';

    html +=  '<div id="or" style="display: none; align-items: center; text-align: center;">';
    html +=  '        <span style="flex: 1; border-bottom: 1px solid #ccc;"></span>';
    html +=  '        <span class="translatedText" style="padding: 0 10px; color: #666;">OR</span>';
    html +=  '        <span style="flex: 1; border-bottom: 1px solid #ccc;"></span>';
    html +=  '</div><br style="display:none;" id="orbr">';

    html += '<div>';
    html += '<span class="translatedText">Name</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" readonly id="name"></input>';

    html += '<button id="searchbtn" style="display:none; width:100%; font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: #696cff;background: #fefeff;padding: 6px;" onclick="search()"><span class="translatedText">Search</span></button>';
    html += '<button id="resetbtn" style="display:none; width:60%; font-size: 18px;text-transform: uppercase;font-weight: bold;border: 1px solid #696cff;margin-top: 5px;line-height: 16px;border-radius: 25px;color: rgb(255 255 255);background: rgb(105 108 255);padding: 6px;" onclick="reset()"><span class="translatedText">Reset</span></button>';
    html += '<br style="display:none;" id="searchbr">';

    
    html += '<span class="translatedText">E-mail</span>';
    html += '<input type="email" value="" readonly id="email"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" readonly id="mobile"></input>';
    html += '<div>';
    html += '<span class="translatedText">Mobile 2</span>';
    html += ' <span style="color:red;">*</span>';
    html += ' </div>';
    html += '<input type="text" value="" readonly id="mobile2"></input>';
    html += '<div>';

    html += '</div>';

    html += '</div>';
    document.getElementById("personal_info").innerHTML = html;

    document.querySelectorAll('input[name="identity"]').forEach((radio) => {
        radio.addEventListener('change', function() {
            if (this.checked) {
                if (this.value === '1') 
                {
                    //get localstorage and pump
                    var membercode = localStorage.getItem("MemberCode") && localStorage.getItem("MemberCode") != 'null' ? localStorage.getItem("MemberCode") : "" ;
                    var name = localStorage.getItem("Name") && localStorage.getItem("Name") != 'null' ? localStorage.getItem("Name") : "" ;
                    var email = localStorage.getItem("Mail") && localStorage.getItem("Mail") != 'null' ? localStorage.getItem("Mail") : "" ;
                    var mobile = localStorage.getItem("Mobile") && localStorage.getItem("Mobile") != 'null' ? localStorage.getItem("Mobile") : "" ;
                    var hometel = localStorage.getItem("HomeTel") && localStorage.getItem("HomeTel") != 'null' ? localStorage.getItem("HomeTel") : "" ;

                    document.getElementById("membercode").value = membercode;
                    document.getElementById("name").value = name;
                    document.getElementById("email").value = email;
                    document.getElementById("mobile").value = mobile;
                    document.getElementById("mobile2").value = hometel;

                    document.getElementById("membercode").setAttribute("readonly", "");
                    document.getElementById("name").setAttribute("readonly", "");

                    document.getElementById('or').style.display = 'none';
                    document.getElementById('orbr').style.display = 'none';

                    document.getElementById('searchbtn').style.display = 'none';
                    // document.getElementById('searchbr').style.display = 'none';
                    document.getElementById('resetbtn').style.display = 'none';


                } 
                else if (this.value === '2') 
                {
                    document.getElementById("membercode").value = "";
                    document.getElementById("name").value = "";
                    document.getElementById("email").value = "";
                    document.getElementById("mobile").value = "";
                    document.getElementById("mobile2").value = "";

                    document.getElementById('or').style.display = 'flex';
                    document.getElementById('orbr').style.display = 'block';
                    document.getElementById('searchbtn').style.display = 'block';
                    // document.getElementById('searchbr').style.display = 'block';
                    document.getElementById('resetbtn').style.display = 'block';
                    document.getElementById("membercode").removeAttribute("readonly");
                    document.getElementById("name").removeAttribute("readonly");
                    document.getElementById("membercode").focus();

                }
            }
        });
    });
}

function reset()
{
    document.getElementById("membercode").value = "";
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("mobile").value = "";
    document.getElementById("mobile2").value = "";
}

function search()
{
    //search member details
    var membercode = document.getElementById("membercode").value;
    var membername = document.getElementById("name").value;
    var criteria = "";
    var search = "";

    if(membercode == "" && membername == "")
    {
        alert("Please fill in member code or member name for searching. กรุณากรอกรหัสสมาชิกหรือชื่อสมาชิกเพื่อค้นหา");
        return false;
    }
    if(membercode != "")
    {
        search = membercode;
        criteria = "MemberCode";
    }
    else if(membername != "" && membercode == "")
    {
        search = membername;
        criteria = "Name";
    }
    else
    {
        alert("Please use either member code or member name for to search member. กรุณาใช้รหัสสมาชิกหรือชื่อสมาชิกเพื่อค้นหาสมาชิก");
        return false;
    }

    $.ajax({
        type: "POST",
        url: "https://thailand.ganoclinic.com/api/searchMemberDetails",
        data: {search : search, criteria : criteria},
        success: function(result)
        {
            var result = JSON.parse(result);
            console.log(result['resultStatus']);
            if(result['resultStatus'] == "fail")
            {
                alert("Member not found. Please try again. ไม่พบข้อมูลกรุณาลองอีกครั้ง");
                return false;
            }
            else
            {
                document.getElementById("membercode").value = result['member']['MemberCode'];
                document.getElementById("name").value = result['member']['Name'];
                document.getElementById("email").value = result['member']['Mail'];
                document.getElementById("mobile").value = result['member']['Mobile'];
                document.getElementById("mobile2").value = result['member']['HomeTel'];
            }
        }
    });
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
    removeMemberCharge();

    //check if info filled and payment method checked
    var identity = document.querySelector('input[name="identity"]:checked') ? document.querySelector('input[name="identity"]:checked').value : "";
    var membercode = document.getElementById("membercode").value;
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var mobile = document.getElementById("mobile").value;
    var mobile2 = document.getElementById("mobile2").value;

    if(identity == "" || membercode == "" || name == "")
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
        "member_code" : membercode,
        "stockist_code" : localStorage.getItem("MemberCode"),
        "name" : name,
        "email" : email,
        "mobile" : mobile,
        "mobile2" : mobile2,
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
