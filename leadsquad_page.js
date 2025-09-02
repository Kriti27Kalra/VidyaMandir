var USE_STAGING = false;
var SURL = "https://marketplace.vidyamandir.com/api/status/success?source=web";
var FURL = "https://marketplace.vidyamandir.com/api/status/failure?source=web&cb=";
var CURL = "https://marketplace.vidyamandir.com/api/status/cancel?source=web&cb=";
let API_MARKET_PLACE = "https://marketplace.vidyamandir.com";
let API_BL = "https://bl.vidyamandir.com";
let APP_URL = "https://app.vidyamandir.com";
// Added By Ajay
var API_WP = "https://registrations.vidyamandir.com/wp-json/vmc/v1";
// End

console.log('API_WP', API_WP);



// Added By ajay

var selectedRegion = null;
var regionList = [];
var countryCode = "IN";

/* Ready state */
/*
Value   State               Description
0       UNSENT              Client has been created. open() not called yet.
1       OPENED              open() has been called.
2       HEADERS_RECEIVED    send() has been called, and headers and status are available.
3       LOADING             Downloading; responseText holds partial data.
4       DONE                The operation is complete.
*/
/* API - HTTP - XML HTTP Request */





var requestInProcessing = 0;

function showLoader() {
    if (requestInProcessing <= 0) {
        return;
    }
    document.getElementById("processing_overlay").hidden = false;
}

function hideLoader() {
    if (requestInProcessing > 0) {
        return;
    }
    document.getElementById("processing_overlay").hidden = true;
}


function callApiForValues(requestType, apiUrl, callback, headers, payload = null) {
    requestInProcessing++;
    showLoader();
    let xhttp = new XMLHttpRequest();
    xhttp.open(requestType, apiUrl, true);
    xhttp.onreadystatechange = function() {
        if (this.readyState === 4) {
            requestInProcessing--;
            hideLoader();
            if (this.status === 200) {
                callback(this.responseText);
            } else if (this.response == null && this.status === 0) {
                console.log("The computer appears to be offline.");
            } else {
                console.log("Some error occured in api ", apiName);
            }
        }
    };
    for (let key in headers) {
        xhttp.setRequestHeader(key, headers[key]);
    }
    xhttp.send(payload);
}

function callMarketPlaceApi(requestType, apiName, callback, headers, payload = null) {
    var url = API_MARKET_PLACE + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
}

function callWPApi(requestType, apiName, callback, headers, payload = null) {
    var url = API_WP + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
}

function pageLoaded() {
    //get regions
    getMarketPlaceRegionsForCountry();
}

// $('#city1').Click(function(){
// 	if(selectedRegion == 0){
// 		$('#select_region_error').innerHTML('Please select state first');
// 	}
// });

/* User data */

function prepareRegionOptionsSelection(regionList) { //need
    var regionChoice = document.getElementById("select_region");

    for (i = 0; i < regionList.length; i++) {
        var region = regionList[i];
        var option = document.createElement("option");
        option.text = region.name;
        regionChoice.add(option);
    }

    //no region selected initially
    regionChoice.selectedIndex = 0;
}

function prepareRegionOptionsSelectionNeet(regionList) { //need
    var regionChoice = document.getElementById("select_region1");

    for (i = 0; i < regionList.length; i++) {
        var region = regionList[i];
        var option = document.createElement("option");
        option.text = region.name;
        regionChoice.add(option);
    }

    //no region selected initially
    regionChoice.selectedIndex = 0;
}

function getMarketPlaceRegionsForCountrySuccess(responseText) { //need
    var response = JSON.parse(responseText);
    if (response.error) {
        alert(response.error.errorMessage);
        return;
    }

    regionList = response.available_regions;
    if (regionList == undefined || regionList.length == null || regionList.length == 0) {
        alert("States can't be fetched for India. Please try again.");
        return;
    }

    prepareRegionOptionsSelection(response.available_regions);
    prepareRegionOptionsSelectionNeet(response.available_regions);
}

function getMarketPlaceRegionsForCountry() { //need
    var apiName = "/rest/V1/directory/countries/" + countryCode;
    var headers = {
        "Content-Type": "application/json",
        SupportedApiVersion: "1",
    };
    callMarketPlaceApi("GET", apiName, getMarketPlaceRegionsForCountrySuccess, headers);
}


var cityListArr = null;

function updateCitiesOptions(cityListJSON) { //need 
    cityListArr = JSON.parse(cityListJSON);
    var elCity = document.getElementById("city1");

    for (o = elCity.options.length - 1; i >= 1; i--) {
        elCity.remove(i);
    }

    console.log(selectedRegion);
    for (i = 0; i < cityListArr.length; i++) {
        var course = cityListArr[i];
        var option = document.createElement("option");
        //option.value = course.code;
        option.value = course.value;
        option.text = course.value;
        elCity.add(option);
    }

    //elCity.selectedIndex = 0;
}


var cityListArr1 = null;

function updateCitiesOptions1(cityListJSON) { //need 
    cityListArr1 = JSON.parse(cityListJSON);
    var elCity = document.getElementById("city2");

    for (o = elCity.options.length - 1; i >= 1; i--) {
        elCity.remove(i);
    }

    console.log(selectedRegion);
    for (i = 0; i < cityListArr1.length; i++) {
        var course = cityListArr1[i];
        var option = document.createElement("option");
        //option.value = course.code;
        option.value = course.value;
        option.text = course.value;
        elCity.add(option);
    }

    //elCity.selectedIndex = 0;
}


function regionOptionSelected() {
    var regionChoice = document.getElementById("select_region");
    var selectedIndex = regionChoice.selectedIndex;
    if (selectedIndex == 0) {
        selectedRegion = null;
    } else {
        callWPApi("GET", "/cities/" + regionChoice.selectedOptions[0].text, updateCitiesOptions, {}, null);
        selectedRegion = regionList[selectedIndex - 1];
    }
}

function regionOptionSelected1() {
    var regionChoice = document.getElementById("select_region1");
    var selectedIndex = regionChoice.selectedIndex;
    if (selectedIndex == 0) {
        selectedRegion = null;
    } else {
        callWPApi("GET", "/cities/" + regionChoice.selectedOptions[0].text, updateCitiesOptions1, {}, null);
        selectedRegion = regionList[selectedIndex - 1];
    }
}

//End

function callApiForLead(requestType, apiUrl, prdUrl, headers, payload = null) {
    requestInProcessing++;
     showLoader();
    let xhttp = new XMLHttpRequest();
    xhttp.open(requestType, apiUrl, true);
    xhttp.onreadystatechange = function() {
        if (this.readyState === 4) {
            requestInProcessing--;
             hideLoader();

            $(".close-loginModal").click();
            if (this.status === 200) {
                //var apiResponse = JSON.parse(this.response);
                // console.log(apiResponse)
                
                $("#loginModal").hide();

            } else if (this.status === 0) {
                console.log("The computer appears to be offline.");
            } else {
                console.log(apiUrl);
                console.log(this.status);
                var apiResponse = JSON.parse(this.response);
                console.log(apiResponse);
                console.log("Some error occured in api ", apiUrl);
            }
        }
    };
    for (let key in headers) {
        xhttp.setRequestHeader(key, headers[key]);
    }
    xhttp.send(payload);
}



function callLeadApi(requestType, apiName, prdAPI, headers, payload = null) {
    var url = API_BL + apiName;
    var prdUrl = APP_URL + prdAPI;
    callApiForLead(requestType, url, prdUrl, headers, payload);
}





function validateFields(i) {



    fullName = document.getElementById("name" + i).value.trim();
    if (fullName == undefined || fullName == null || fullName.length == 0) {
        document.getElementById("fullname_error" + i).innerHTML = "Please enter student's full name";
        return true;
    }
    document.getElementById("fullname_error" + i).innerHTML = "";

    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    if (mobileNumber == undefined || mobileNumber == null || mobileNumber.length == 0) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter Student's Phone Number";
        return true;
    }
    var mobileRegex = /^[6-9][0-9]{9}$/;
    if (mobileRegex.test(String(mobileNumber).toLowerCase()) === false) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter a valid 10-digit mobile number";
        return true;
    }
    document.getElementById("mobile_error" + i).innerHTML = "";

    var emailAddress = document.getElementById("email" + i).value.trim();
    if (emailAddress == undefined || emailAddress == null || emailAddress.length == 0) {
        document.getElementById("email_error" + i).innerHTML = "Please enter Email Id";
        return true;
    }

    select_region = document.getElementById("select_region").value.trim();
    if (select_region == undefined || select_region == null || select_region.length == 0) {
        document.getElementById("select_region_error").innerHTML = "Please select State";
        return true;
    }

    city = document.getElementById("city" + i).value.trim();
    console.log(city);
    if (city == undefined || city == null || city.length == 0) {
        console.log(selectedRegion);
        if (selectedRegion == null || selectedRegion == 0) {
            document.getElementById("select_region_error").innerHTML = "Please select State";
            return true;
        } else {
            document.getElementById("select_region_error").innerHTML = "";
        }

        document.getElementById("city_error" + i).innerHTML = "Please select city";
        return true;
    } else {
        document.getElementById("city_error" + i).innerHTML = "";
        document.getElementById("select_region_error").innerHTML = "";
    }


    //

    var studentclass = document.getElementById("class" + i).value.trim();
    if (studentclass == undefined || studentclass == null || studentclass == 'Select Class' || studentclass.length == 0) {
        document.getElementById("class_error" + i).innerHTML = "Please select Class";
        return true;
    }
    document.getElementById("class_error" + i).innerHTML = "";

    return false;
}



function startLeadProcess(i) {

    let validationError = validateFields(i);
    if (validationError) {
        return;
    }
    // document.getElementById("proceed_to_pay").disabled = true;
    var gclid_field = document.getElementById("gclid_field").value.trim();
    var fullName = document.getElementById("name" + i).value.trim();
    leadSource = document.getElementById("source" + i).value.trim();
    pid = document.getElementById("pid" + i).value.trim();
    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    var emailAddress = document.getElementById("email" + i).value.trim();
    var state = document.getElementById("select_region").value.trim();
    var city = document.getElementById("city" + i).value.trim();
    var studentclass = document.getElementById("class" + i).value.trim();
    var couponCode,
        element = document.getElementById("couponCode" + i);
    if (element != null) {
        couponCode = element.value;
        var prdAPI = "/home/learn-payment?pid=" + pid + "&couponCode=" + couponCode;
    } else {
        var prdAPI = "/home/learn-payment?pid=" + pid;

    }
    var splitNames = fullName.split(" ");
    if (splitNames.length > 1) {
        firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
        lastName = splitNames[splitNames.length - 1];
    } else {
        firstName = fullName;
        lastName = "";
    }

    var apiName = "/vmc/insertleadSquardRequest";

    var json = [

        {
            "Attribute": "FirstName",
            "Value": firstName
        },
        {
            "Attribute": "LastName",
            "Value": lastName
        },
        {
            "Attribute": "Phone",
            "Value": mobileNumber
        },
        {
            "Attribute": "EmailAddress",
            "Value": emailAddress
        },
        {
            "Attribute": "mx_State",
            "Value": state,
        },
        {
            "Attribute": "mx_City",
            "Value": city
        },
        {
            "Attribute": "mx_Class",
            "Value": studentclass
        },
        {
            "Attribute": "Source",
            "Value": leadSource
        },
        {
            "Attribute": "mx_Product_URL",
            "Value": window.location.href
        },
        {
            "Attribute": "gclid_field",
            "Value": gclid_field
        }

    ];
    var jsonStr = JSON.stringify(json);
    var headers = {
        "Content-Type": "application/json",
        "SupportedApiVersion": 1
    };


    callLeadApi("POST", apiName, prdAPI, headers, jsonStr);

}

/*-------For neet--------------*/


function validateFieldNeets(i) {



    fullName = document.getElementById("name" + i).value.trim();
    if (fullName == undefined || fullName == null || fullName.length == 0) {
        document.getElementById("fullname_error" + i).innerHTML = "Please enter student's full name";
        return true;
    }
    document.getElementById("fullname_error" + i).innerHTML = "";

    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    if (mobileNumber == undefined || mobileNumber == null || mobileNumber.length == 0) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter Student's Phone Number";
        return true;
    }
    var mobileRegex = /^[6-9][0-9]{9}$/;
    if (mobileRegex.test(String(mobileNumber).toLowerCase()) === false) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter a valid 10-digit mobile number";
        return true;
    }
    document.getElementById("mobile_error" + i).innerHTML = "";

    var emailAddress = document.getElementById("email" + i).value.trim();
    if (emailAddress == undefined || emailAddress == null || emailAddress.length == 0) {
        document.getElementById("email_error" + i).innerHTML = "Please enter Email Id";
        return true;
    }

    select_region = document.getElementById("select_region").value.trim();
    if (select_region == undefined || select_region == null || select_region.length == 0) {
        document.getElementById("select_region_error").innerHTML = "Please select State";
        return true;
    }

    city = document.getElementById("city" + i).value.trim();
    console.log(city);
    if (city == undefined || city == null || city.length == 0) {
        console.log(selectedRegion);
        if (selectedRegion == null || selectedRegion == 0) {
            document.getElementById("select_region_error").innerHTML = "Please select State";
            return true;
        } else {
            document.getElementById("select_region_error").innerHTML = "";
        }

        document.getElementById("city_error" + i).innerHTML = "Please select city";
        return true;
    } else {
        document.getElementById("city_error" + i).innerHTML = "";
        document.getElementById("select_region_error").innerHTML = "";
    }


    //

    var studentclass = document.getElementById("class" + i).value.trim();
    if (studentclass == undefined || studentclass == null || studentclass == 'Select Class' || studentclass.length == 0) {
        document.getElementById("class_error" + i).innerHTML = "Please select Class";
        return true;
    }
    document.getElementById("class_error" + i).innerHTML = "";

    return false;
}

function startLeadProcessNeet(i) {

    let validationError = validateFieldNeets(i);
    if (validationError) {
        return;
    }
    // document.getElementById("proceed_to_pay").disabled = true;
    var gclid_field = document.getElementById("gclid_field").value.trim();
    var fullName = document.getElementById("name" + i).value.trim();
    leadSource = document.getElementById("source" + i).value.trim();
    pid = document.getElementById("pid" + i).value.trim();
    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    var emailAddress = document.getElementById("email" + i).value.trim();
    var state = document.getElementById("select_region").value.trim();
    var city = document.getElementById("city" + i).value.trim();
    var studentclass = document.getElementById("class" + i).value.trim();
    var couponCode,
        element = document.getElementById("couponCode" + i);
    if (element != null) {
        couponCode = element.value;
        var prdAPI = "/home/learn-payment?pid=" + pid + "&couponCode=" + couponCode;
    } else {
        var prdAPI = "/home/learn-payment?pid=" + pid;

    }
    var splitNames = fullName.split(" ");
    if (splitNames.length > 1) {
        firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
        lastName = splitNames[splitNames.length - 1];
    } else {
        firstName = fullName;
        lastName = "";
    }

    var apiName = "/vmc/insertleadSquardRequest";

    var json = [

        {
            "Attribute": "FirstName",
            "Value": firstName
        },
        {
            "Attribute": "LastName",
            "Value": lastName
        },
        {
            "Attribute": "Phone",
            "Value": mobileNumber
        },
        {
            "Attribute": "EmailAddress",
            "Value": emailAddress
        },
        {
            "Attribute": "mx_State",
            "Value": state,
        },
        {
            "Attribute": "mx_City",
            "Value": city
        },
        {
            "Attribute": "mx_Class",
            "Value": studentclass
        },
        {
            "Attribute": "Source",
            "Value": leadSource
        },
        {
            "Attribute": "mx_Product_URL",
            "Value": window.location.href
        },
        {
            "Attribute": "gclid_field",
            "Value": gclid_field
        }

    ];
    var jsonStr = JSON.stringify(json);
    var headers = {
        "Content-Type": "application/json",
        "SupportedApiVersion": 1
    };


    callLeadApi("POST", apiName, prdAPI, headers, jsonStr);

}

function startLeadProcessCourse(i) {

    let validationError = validateFieldsCourse(i);
    if (validationError) {
        return;
    }
    // document.getElementById("proceed_to_pay").disabled = true;

    var fullName = document.getElementById("name" + i).value.trim();
    leadSource = document.getElementById("source" + i).value.trim();
    //pid = document.getElementById("pid"+i).value.trim();

    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    var otpsaved = document.getElementById("otp_check").value.trim();
    
    if(otpsaved != '')
    {
        var typeotpr = document.getElementById("name34").value.trim();
        if(otpsaved != typeotpr)
        {

            document.getElementById("fullname_error4").innerHTML = "Wrong OTP, please enter correct OTP.";
             return false;
        }else{

            var prdAPI = "https://www.vidyamandir.com/moct-test.html";


    var splitNames = fullName.split(" ");
    if (splitNames.length > 1) {
        firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
        lastName = splitNames[splitNames.length - 1];
    } else {
        firstName = fullName;
        lastName = "";
    }

    var apiName = "/vmc/insertleadSquardRequest";

    var json = [

        {
            "Attribute": "FirstName",
            "Value": firstName
        },
        {
            "Attribute": "LastName",
            "Value": "mocktest"
        },

        {
            "Attribute": "Phone",
            "Value": mobileNumber
        },

        {
            "Attribute": "Source",
            "Value": leadSource
        }

    ];
    var jsonStr = JSON.stringify(json);
    var headers = {
        "Content-Type": "application/json",
        "SupportedApiVersion": 1
    };


    callLeadApi("POST", apiName, prdAPI, headers, jsonStr);
       
        }

 

    }else{

        var apiName = "/user/sendMobileVerificationCodenew/" + mobileNumber + "?countryCode=" + countryCode + "&registerFor=" + "NAT";
        var headers = {
            "Content-Type": "application/json",
            SupportedApiVersion: "1",
        };
    callBLApi("GET", apiName, registerGuestUserForPurchase, headers, null);

    }

/*var prdAPI = "https://www.vidyamandir.com/Ekalavya-1-Year-Droppers-K.html";


    var splitNames = fullName.split(" ");
    if (splitNames.length > 1) {
        firstName = splitNames.slice(0, splitNames.length - 1).join(" ");
        lastName = splitNames[splitNames.length - 1];
    } else {
        firstName = fullName;
        lastName = "";
    }

    var apiName = "/vmc/insertleadSquardRequest";

    var json = [

        {
            "Attribute": "FirstName",
            "Value": firstName
        },
        {
            "Attribute": "LastName",
            "Value": lastName
        },

        {
            "Attribute": "Phone",
            "Value": mobileNumber
        },

        {
            "Attribute": "Source",
            "Value": leadSource
        },
        {
            "Attribute": "source_URL_kota",
            "Value": prdAPI
        }

    ];
    var jsonStr = JSON.stringify(json);
    var headers = {
        "Content-Type": "application/json",
        "SupportedApiVersion": 1
    };


    callLeadApi("POST", apiName, prdAPI, headers, jsonStr);*/
    

    

}

function callBLApi(requestType, apiName, callback, headers, payload = null) {
    var url = API_BL + apiName;
    callApiForValues(requestType, url, callback, headers, payload);
}



function registerGuestUserForPurchase(responseText) {
    var response = JSON.parse(responseText);
    $(".otpbox").show();
    $("#otp_check").val(response.code);
    console.log(response.code);
}

function validateFieldsCourse(i) {

    fullName = document.getElementById("name" + i).value.trim();
    if (fullName == undefined || fullName == null || fullName.length == 0) {
        document.getElementById("fullname_error" + i).innerHTML = "Please enter  full name";
        return true;
    }
    document.getElementById("fullname_error" + i).innerHTML = "";

    var mobileNumber = document.getElementById("mobile" + i).value.trim();
    if (mobileNumber == undefined || mobileNumber == null || mobileNumber.length == 0) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter  Phone Number";
        return true;
    }
    var mobileRegex = /^[6-9][0-9]{9}$/;
    if (mobileRegex.test(String(mobileNumber).toLowerCase()) === false) {
        document.getElementById("mobile_error" + i).innerHTML = "Please enter a valid 10-digit mobile number";
        return true;
    }
    document.getElementById("mobile_error" + i).innerHTML = "";



    return false;
}