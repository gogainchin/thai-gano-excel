//get details and blablabla  based on datetime and membercode from tempSalesFromApp
//let them upload bank slip
var order_detail_filter = localStorage.getItem("order_detail_filter");
var membercode = localStorage.getItem("MemberCode");

function showLoading() {
    // Show the loading overlay
    document.getElementById('loading-overlay').style.display = 'flex';
}

function hideLoading() {
    // Hide the loading overlay
    document.getElementById('loading-overlay').style.display = 'none';
}

$.ajax({
    type: "GET",
    url: "https://thailand.ganoclinic.com/api/loadDetail/"+membercode+"/"+order_detail_filter+"",
    // data: {category_id : category},
    success: function(result){
        var data = JSON.parse(result);
        if(data['resultStatus'] == "success")
        {
            var json = data['data'][0];
            console.log(json);
            var json2 = JSON.parse(json['json']);
            var cart = json2['cart'];
            var status = json['status'];
            var bank_slip = json['bank_slip'];

            if(json['isCoachSales'] == "1")
            {
                //handle cart
                var html = '';
                var total = 0;
                var total_pv = 0;
                for(var i=0; i< cart.length; i++)
                {
                    total += Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity);
                    // total_pv = total_pv + Number(cart[i].unitpv);
                    total_pv += Number(cart[i].unitpv) * parseInt(cart[i].quantity);

                    if(cart[i].code == "APPSC" || cart[i].code == "APPMEM")
                    {
                        html += '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr;align-items: center;">';
                        html += '<span>'+cart[i].name+'</span>';
                        html += '<span style="font-weight: bold;text-align: right;">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</span>';
                        html += '</div>';
                    }
                    else
                    {
                        html += '<div style="padding:10px;margin-bottom: 20px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1.5fr 1fr 1fr;grid-gap: 50px;align-items: center;justify-items: center;">';
                        html += '<div style="cursor:pointer;text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;"><img style="width:100%; height:100%;" src="'+cart[i].img+'"></img><span>'+cart[i].name+'</span></div></a>';
                        html += '<input type="text" readonly style="margin: 0 10px;width: 40px;text-align: center;border: none;border:none;" value="'+cart[i].quantity+'"></input>';
                        html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
                        html += '</div>';
                    }

                    // html += '<div style="padding:10px;margin-bottom: 20px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1.5fr 1fr 1fr;grid-gap: 50px;align-items: center;justify-items: center;">';
                    // html += '<div style="cursor:pointer;text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;"><img style="width:100%; height:100%;" src="'+cart[i].img+'"></img><span>'+cart[i].name+'</span></div></a>';
                    // html += '<input type="text" readonly style="margin: 0 10px;width: 40px;text-align: center;border: none;border:none;" value="'+cart[i].quantity+'"></input>';
                    // html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
                    // html += '</div>';
                    
                }
                document.getElementById("cart_list").innerHTML = html;

                //handle total
                var html2 = '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr 1fr;align-items: center;">';
                html2 += '<span class="translatedText">Total</span>';
                html2 += '<span style="font-weight: bold;text-align: center;">'+total_pv+'</span>';
                html2 += '<span style="font-weight: bold;text-align: right;">฿'+total+'</span>';
                html2 += '</div>';
                document.getElementById("cart_total").innerHTML = html2;
                updateTranslatedText();

                //handle info
                var html = '<div style="row-gap: 10px; padding: 14px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;">';
                html += '<span class="translatedText">Member Code</span>';
                html += '<input disabled type="text" value="'+json['membercode']+'" id="name"></input>';
                html += '<span class="translatedText">Name</span>';
                html += '<input disabled type="text" value="'+json2['name']+'" id="name"></input>';
                html += '<span class="translatedText">E-mail</span>';
                html += '<input disabled type="email" value="'+json2['email']+'" id="email"></input>';
                html += '<span class="translatedText">Mobile</span>';
                html += '<input disabled type="text" value="'+json2['mobile']+'" id="mobile"></input>';
                html += '<span class="translatedText">Mobile 2</span>';
                html += '<input disabled type="text" value="'+json2['mobile2']+'" id="mobile2"></input>';
                html += '</div>';
                document.getElementById("personal_info").innerHTML = html;
                updateTranslatedText();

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
            else
            {
                //handle cart
                var html = '';
                var total = 0;
                var total_pv = 0;
                for(var i=0; i< cart.length; i++)
                {
                    total += Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity);
                    // total_pv = total_pv + Number(cart[i].unitpv);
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
                        html += '<div style="cursor:pointer;text-align: center;display: flex;flex-direction: column;align-content: center;align-items: center;justify-content: center;flex-wrap: wrap;"><img style="width:100%; height:100%;" src="'+cart[i].image+'"></img><span>'+cart[i].name+'</span></div></a>';
                        html += '<select disabled onchange="updateQuantity(this.id, this.value, '+cart[i].quantity+')" id="'+cart[i].code+'">';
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
                        html += '<div style="display: flex;flex-direction: column;width: 100%;height: 100%;position: relative;justify-content: center;align-items: center;"><h6 class="card-title mb-2" style="width:100%; text-align:center;" id="price">฿'+Number(cart[i].unitdp).toFixed(2) * parseInt(cart[i].quantity)+'</h6></div>';
                        html += '</div>';
                    }
                }
                document.getElementById("cart_list").innerHTML = html;

                //handle total
                var html2 = '<div style="padding: 12px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr 1fr 1fr;align-items: center;">';
                html2 += '<span class="translatedText">Total</span>';
                html2 += '<span style="font-weight: bold;text-align: center;">'+total_pv+'</span>';
                html2 += '<span style="font-weight: bold;text-align: right;">฿'+total+'</span>';
                html2 += '</div>';
                document.getElementById("cart_total").innerHTML = html2;
                updateTranslatedText();

                //handle info
                var html = '<div style="row-gap: 10px; padding: 14px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;">';
                html += '<span class="translatedText">Name</span>';
                html += '<input disabled type="text" value="'+json2['shipping_name']+'" id="name"></input>';
                html += '<span class="translatedText">E-mail</span>';
                html += '<input disabled type="email" value="'+json2['shipping_email']+'" id="email"></input>';
                html += '<span class="translatedText">Mobile</span>';
                html += '<input disabled type="text" value="'+json2['shipping_mobile']+'" id="mobile"></input>';
                html += '<span class="translatedText">Mobile 2</span>';
                html += '<input disabled type="text" value="'+json2['shipping_mobile2']+'" id="mobile2"></input>';
                html += '<span class="translatedText">Shipping Address</span>';
                html += '<textarea rows="4" disabled type="text" value="'+json2['shipping_address1']+'" id="address1">'+json2['shipping_address1']+'</textarea>';
                html += '</div>';
                document.getElementById("personal_info").innerHTML = html;
                updateTranslatedText();

                var html = '<div style="padding: 10px;box-shadow: 10px 10px #e7d8d8;border: 0.5px solid #c9b5b5;display: grid;grid-template-columns: 1fr;justify-items: center;">';
                if(json2['payment_method'] == "ewallet")
                {
                    html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="bank_in" name="payment_method" disabled> <span class="translatedText">Bank In</span></label>';
                    html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="ewallet" name="payment_method" checked> <span class="translatedText">E-Wallet</span></label>';
                }
                else
                {
                    html += '<b style="width: 100%;text-align: center;"><u>Bank Account Details รายละเอียดบัญชีธนาคาร</u></b><br>';
                    html += '<p style="width: 100%;text-align: center;">ชื่อธนาคาร : Bangkok Bank</p>';
                    html += '<p style="width: 100%;text-align: center;">เลขบัญชี : 129-5-12256-6</p>';
                    html += '<p style="width: 100%;text-align: center;">ชื่อบัญชี : บจ.กาโนเอ็กเซล เอ็นเตอร์ไพรส์ (ประเทศไทย) จำกัด</p>';
                    html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="bank_in" name="payment_method" checked> <span class="translatedText">Bank In</span></label>';
                    // html += '<label style="display:inline-flex;align-items:center;gap:10px;margin:5px 0;cursor: pointer;"><input type="radio" id="payment_method2" value="ewallet" name="payment_method" disabled> <span class="translatedText">E-Wallet</span></label>';
                }
                html += '<div id="bank_qrcode" style="width: 100%;padding: 10px;text-align: center;"></div>';
                html += '</div>';
                document.getElementById("payment_method").innerHTML = html;
            }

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
            
            updateTranslatedText();

            var img = "";
            //handle status -> bank upload image or ewallet done
            if(status == "P" || status == "R")
            {
                // img += '<div class="uploader">';
                // img += '    <label for="fileInput" class="upload-label">Choose Image</label>';
                // img += '    <input type="file" id="fileInput" accept="image/*">';
                // img += '    <div id="preview"></div>';
                // img += '    <button id="uploadButton">Upload Bank Slip อัพโหลดสลิปธนาคาร</button>';
                // img += '</div>';
                if(bank_slip != "" && bank_slip != null && bank_slip != "NULL")
                {
                    img += '<div class="uploader">';
                    img += '    <div id="preview"><img src="'+bank_slip+'"></img></div>';
                    img += '</div>';
                    document.getElementById("image_upload").innerHTML = img;
                }
                else
                {
                    img += '<div class="uploader" style="border: 2px dashed #ccc; padding: 20px;text-align: center;">';
                    img += '<input type="file" id="fileInput" accept="image/*">';
                    img += '<div id="preview"></div>';
                    img += '<button id="uploadButton" style="display:none;">Upload Bank Slip อัพโหลดสลิปธนาคาร</button>';
                    img += '</div>';
                    document.getElementById("image_upload").innerHTML = img;
                    document.getElementById('fileInput').addEventListener('change', function(event) {
                        let file = event.target.files[0];
                        if (file) {
                            let reader = new FileReader();
                            reader.onload = function(e) {
                                let img = document.createElement('img');
                                img.src = e.target.result;
                                document.getElementById('preview').innerHTML = '';
                                document.getElementById('preview').appendChild(img);
                                document.getElementById('uploadButton').style.display = 'inline-block';
                            }
                            reader.readAsDataURL(file);
                        }
                    });
                    
                    document.getElementById('uploadButton').addEventListener('click', function() {
                        showLoading();
                        let fileInput = document.getElementById('fileInput');
                        let file = fileInput.files[0];
                        if (file) {
                            let formData = new FormData();
                            formData.append('image', file);
                            var description = localStorage.getItem("MemberCode")+ "_" + localStorage.getItem("order_detail_filter");
                            formData.append('description', description);
                            formData.append('membercode', localStorage.getItem("MemberCode"));
                            formData.append('filter', localStorage.getItem("order_detail_filter"));
                    
                            fetch('https://thailand.ganoclinic.com/api/uploadBankSlip', {
                                method: 'POST',
                                body: formData
                            })
                            .then(response => response.json())
                            .then(data => {
                                // console.log('Success:', data);
                                hideLoading();
                                alert('Bank Slip upload successfully. Please wait for verification. อัพโหลดสลิปธนาคารเรียบร้อยแล้ว กรุณารอการตรวจสอบ');
                                window.location.href = "shopping_order.html";
                            })
                            .catch(error => {
                                // console.error('Error:', error);
                                hideLoading();
                                alert('Bank Slip upload failed.');
                                window.location.href = "shopping_order.html";
                            });
                        }
                    });
                }
            }
            else if(status == "A")
            {
                img += "<img src='img/paid.png'></img>";
                document.getElementById("image_upload").innerHTML = img;
            }
            else
            {
                alert("ERROR");
                window.location.href = "shopping_order.html";
            }
            
        }
        else
        {
            alert(result);
        }

    }
});