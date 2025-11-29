//load product
$(document).ready(function () {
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
function loadProduct(category = 0, category_name = "ทั้งหมด ALL")
{
    $.ajax({
        type: "GET",
        url: "https://thailand.ganoclinic.com/api/loadProduct/"+category+"",
        // data: {category_id : category},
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

                    if(data['data'][i]['outofstock'] == "1")
                    {
                        html += '';
                        html += '<div class="col-lg-6 col-md-12 col-6 mb-4">';
                        html += '  <div class="card">';
                        html +=   '<div class="card-body">';
                        html +='      <div class="card-title d-flex align-items-start justify-content-between">';
                        html +='        <div class="avatar flex-shrink-0" style="width:100%;height: 100%;">';
                        html +='          <img src="'+img_source+'" alt="'+data['data'][i]['code']+'" class="rounded"/>';
                        html +='        </div>';
                        html +='      </div>';
                        html +='     <span class="fw-semibold d-block mb-1" style="width:100%; text-align:center;">'+data['data'][i]['description']+'</span>';
                        html +='      <h3 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(data['data'][i]['unitdp']).toFixed(2)+'</h3>';
                        html +='      <div style="text-align: center;width:100%;"><button type="button" style="font-size: 13px;text-transform: uppercase;font-weight: bold;border: 1px solid #f1f1f1;padding: 6px 14px;margin-top: 5px;line-height: 16px; border-radius: 25px;color: #fff;background: #afafaf;" class="btn bg-cart"><i class="fa fa-cart-plus mr-2" style="font-size:20px"></i> <span class="translatedText">Out Of Stock</span></button></div>';
                        html +='    </div>';
                        html +='  </div>';
                        html +=' </div>';
                    }
                    else
                    {
                        html += '';
                        html += '<div class="col-lg-6 col-md-12 col-6 mb-4">';
                        html += '  <div class="card">';
                        html +=   '<div class="card-body">';
                        html +='      <div onclick="detail(`'+data['data'][i]['code']+'`)" class="card-title d-flex align-items-start justify-content-between">';
                        html +='        <div class="avatar flex-shrink-0" style="width:100%;height: 100%;">';
                        html +='          <img src="'+img_source+'" alt="'+data['data'][i]['code']+'" class="rounded"/>';
                        html +='        </div>';
                        html +='      </div>';
                        html +='     <span class="fw-semibold d-block mb-1" style="width:100%; text-align:center;">'+data['data'][i]['description']+'</span>';
                        html +='      <h3 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(data['data'][i]['unitdp']).toFixed(2)+'</h3>';
                        html +='      <div style="text-align: center;width:100%;"><button onclick="addToCart(`'+data['data'][i]['code']+'`, `'+Number(data['data'][i]['unitdp']).toFixed(2)+'`, `'+data['data'][i]['description']+'`, `'+img_source+'`, `'+Number(data['data'][i]['unitpv']).toFixed(2)+'`, `'+Number(data['data'][i]['unitbv']).toFixed(2)+'`)" type="button" style="font-size: 13px;text-transform: uppercase;font-weight: bold;border: 1px solid #f1f1f1;padding: 6px 14px;margin-top: 5px;line-height: 16px; border-radius: 25px;color: #fff;background: #696cff;" class="btn bg-cart"><i class="fa fa-cart-plus mr-2" style="font-size:20px"></i> <span class="translatedText">Add To Cart</span></button></div>';
                        html +='    </div>';
                        html +='  </div>';
                        html +=' </div>';
                    }
                }
                document.getElementById("product_list").innerHTML = html;

                var html2 = '<a class="dropdown-item" onclick="loadProduct(0)" href="javascript:void(0);">ทั้งหมด ALL</a>';
                for(var a = 0; a< data['category_list'].length; a++)
                {
                    var categoryName = "";
                    if(data['category_list'][a]['description'] == "NIL")
                    {
                        categoryName = "ผลิตภัณฑ์ทั่วไป Other Products";
                    }
                    else if(data['category_list'][a]['description'] == "COSMETICS")
                    {
                        categoryName = "เวชสำอาง G-Beaute";
                    }
                    else if(data['category_list'][a]['description'] == "BEVERAGES")
                    {
                        categoryName = "เครื่องดื่มเพื่อสุขภาพ Beverages";
                    }
                    else if(data['category_list'][a]['description'] == "MEDICINES")
                    {
                        categoryName = "ยาและผลิตภัณฑ์เสริมอาหาร Supplements";
                    }
                    else if(data['category_list'][a]['description'] == "GANODAILY")
                    {
                        categoryName = "ผลิตภัณฑ์ดูแลส่วนบุคคล Presonal Care";
                    }

                    html2 += '<a class="dropdown-item" onclick="loadProduct('+data['category_list'][a]['id']+', `'+categoryName.toUpperCase()+'`)" href="javascript:void(0);">'+categoryName.toUpperCase()+'</a>';
                }
                document.getElementById('category_list').innerHTML = html2;
                updateTranslatedText();
            }
            else
            {
                navigator.notification.alert(
                    'Failed to load product! โหลดสินค้าไม่สำเร็จ !',  // message
                    redirect,         // callback
                    'Failed ล้มเหลว',            // title
                    'Ok'                  // buttonName
                );
            }
        }
    });
    //set selected category by using id
    document.getElementById("current_category").innerHTML = category_name;

}
function nothing(){}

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

function addToCart(code, unitdp, name, image, unitpv, unitbv)
{
    var cart = localStorage.getItem("cart");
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