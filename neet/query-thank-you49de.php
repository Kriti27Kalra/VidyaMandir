<?php 

ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

define('DBUSER', 'migvmc');
define('DBPASS', 'Gy#!375mw$5tec');
define('DBSERVER', 'vmcdbs.vidyamandir.com');
define('DBNAME', 'vmc_portal');
define('DOMAINNAME', 'https://registrations.vidyamandir.com/');
//print_r($_GET) ; die;

$conn = new mysqli(DBSERVER, DBUSER, DBPASS, DBNAME);

date_default_timezone_set('Asia/Kolkata');

// Check connection
if ($conn->connect_error) {
 die("Connection failed: " . $conn->connect_error);
}


 
   
    $name = $_GET['name'];
    $email = $_GET['email'];
    $mobile = $_GET['mobile']; 
    
    
        $class = $_GET['course'];
    
    $mode = $_GET['mode'];
    $preferred_center = '';
     $select_region_state = $_GET['select_region_state'];
     $select_city_state = $_GET['select_city_state'];
    $createddate = date('Y-m-d H:i:s');
    $URL=$_SERVER['REQUEST_URI'];   

    $sql = "INSERT INTO VMC_medical_Enquery ".
        "(Name,email,phone,preferred_center,course,Mode,state,city,url,date) "."VALUES ".
        "('$name','$email','$mobile','$preferred_center','$class','$mode','$select_region_state','$select_city_state','$URL','$createddate')";

        if ($conn->query($sql) === TRUE) {
            
          } else {
           echo "Error: " . $sql . "<br>" . $conn->error;
          }



?>

<!doctype html>
<html>

<head>
  

    <meta charset="utf-8">
    <meta http-equiv="x-ua-compatible" content="ie=edge">
    <title>Vidyamandir Classes - NEET</title>
    <meta name="description" content="">
    <meta name="viewport" content="width=device-width, initial-scale=1">

<meta name="google-site-verification" content="SWofyrDKDgFh23tTaJWt1DhlHq2TRd4mh2tI-zx8b1k"  />
    <!-- Google tag (gtag.js) -->
    <script async src="https://www.googletagmanager.com/gtag/js?id=G-FWG83LWTCT"></script>
    <script>
        window.dataLayer = window.dataLayer || [];

        function gtag() {
            dataLayer.push(arguments);
        }
        gtag('js', new Date());
        gtag('config', 'G-FWG83LWTCT');
    </script>
<!-- Google Tag Manager -->
<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TK3CK6ZT');</script>
<!-- End Google Tag Manager -->


    <link rel="manifest" href="site.webmanifest">
    <link rel="shortcut icon" type="image/x-icon" href="assets/favicon.png">
    <!-- Place favicon.ico in the root directory -->

    <!-- CSS here -->
    <link rel="stylesheet" href="assets/css/bootstrap.min.css">
    <link rel="stylesheet" href="assets/css/animate.min.css">
    <link rel="stylesheet" href="assets/css/custom-animation.css">
    <link rel="stylesheet" href="assets/css/magnific-popup.css">
    <link rel="stylesheet" href="assets/css/fontawesome.min.css">
    <link rel="stylesheet" href="assets/css/meanmenu.css">
    <link rel="stylesheet" href="assets/css/flaticon.css">
    <link rel="stylesheet" href="assets/css/nice-select.css">
    <link rel="stylesheet" href="assets/css/venobox.min.css">
    <link rel="stylesheet" href="assets/css/backToTop.css">
    <link rel="stylesheet" href="assets/css/slick.css">
    <link rel="stylesheet" href="assets/css/owl.carousel.min.css">
    <link rel="stylesheet" href="assets/css/swiper-bundle.css">
    <link rel="stylesheet" href="assets/css/default.css">
    <link rel="stylesheet" href="assets/css/main.css">
    <style>
        .theme-bg {
    background: #b60b0b;
}
    </style>
</head>

<body>

    <!-- <body class="with-popup"> -->

    <!-- <div class="position-fixed launch-popup justify-content-center bg-skin">
        <div class="align-self-center text-center p-5 border m-4" style="border-width: 8px !important;border-color:#58181f!important;">

            <div class="d-block text-center">
                <img src="assets/images/Study_Abroad.png" style="margin-bottom: 1rem;height: 7rem;" alt="">
            </div>

            <a id="close-popup" class="close p-2" style="position:absolute; top:0; right:0;"> X </a>
            <h1 class="mb-0 font-weight-bold text-primary mt-4" style=" font-size: 3rem;"> Vidyamandir Classes</h1>
            <h2 class="font-weight-bold text-primary" style="font-size: 3rem; margin-bottom:2rem;"> Proudly Broadens its Horizons </h1>
                <p class="mb-4 text-primary"> <span class="h2 font-weight-bold mb-1 d-block">  We Welcome You </span> <span class="h2 font-weight-bold mb-3">  on the Grand Launch of VMC Study Abroad </span> </p>
                <p class="mb-0 h4 text-primary">Your Gateway to the World’s Best Universities</p>
        </div>
    </div> -->

  <!-- Google Tag Manager (noscript) -->
<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TK3CK6ZT"
height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>
<!-- End Google Tag Manager (noscript) -->

    <div class="d-flex flex-column vh-100">
        <header class="border-bottom py-2">
            <div class="container">
                <div class="row align-items-center">
                    <a href="index.html" class="col-auto">
                        <img style="    width: 18rem;
    MAX-WIDTH: 100%;
    
    padding: 9px;" class="mb-1" alt="Vidyamandir Classes" src="assets/img/logo-med.png">
                    </a>
                    <div class="col">
                        <a href="#support-and-services" class="d-block d-sm-none float-end text-yellow text-decoration-none"> Contact Us </a>
                        <div class="row justify-content-end d-none d-sm-flex  h-100">
                            <div class="col-auto align-self-center">
                                <div class="d-inline-flex text-decoration-none">
                                    <div class="col-auto text-yellow d-flex justify-content-center rounded px-2">
                                        <i class="fas fa-phone align-self-center mb-0 h6"></i>
                                    </div>
                                    <div class="col px-1">
                                        <p class="p m-0"> <a class="text-decoration-none" href="tel:9310102804" style="color:#b60b0b">
+91 931010 2804
</a>, <a class="text-decoration-none" href="tel:011 452211 91/2/3" style="color:#b60b0b">+91 11 452211 91/2/3</a> </p>
                                    </div>
                                </div>
                            </div>
                            <div class="col-auto align-self-center">
                                <a href="mailto:medical@vidyamandir.com" class="d-inline-flex text-decoration-none">
                                    <div class="col-auto d-flex justify-content-center rounded px-2">
                                        <i class="fas fa-envelope align-self-center mb-0 h6" style="color:#000"></i>
                                    </div>
                                    <div class="col px-1">
                                        <p class="p m-0 text-truncate" style="color:#b60b0b"> medical@vidyamandir.com </p>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>


        <section class="bg-skin flex-grow-1">
            <div class="container  h-100">


                <div class="row justify-content-center  h-100">
                    <div class="col-md-6 col-sm-6 theme-bg p-4 d-flex h-100">
                        <div class="align-self-center text-center w-100 text-white">

                            <div class="text-center">
                                <i class="fas fa-thumbs-up h1" style="font-size: 3rem;"></i>
                            </div>

                            <h1 class="cera-medium m-4 h6 text-white"> <span class="h1 cera-black">Thanks</span> <br> for submitting your details </h1>

                            <p class="mb-3 text-white"> Our executive will contact you soon </p>

                            <div class="text-white">
                                <a onclick="history.back()" class="btn bg-yellow" style="color:#fff"> Back to HOME </a>
                                <a href="https://neet.vidyamandir.com/" class="btn btn-white bg-white ms-2"> Go to Website  </a>
                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>

        <footer class="text-center">
            <div class="small py-2 border-dark">
                © 2024 VMC NEET | All Rights Reserved
            </div>
        </footer>
    </div>


    <script src="assets/js/vendor/jquery.min.js"></script>
    <script src="assets/js/bootstrap.bundle.min.js"></script>
    <script src="assets/js/isotope.pkgd.min.js"></script>
    <script src="assets/js/slick.min.js"></script>
    <script src="assets/js/swiper-bundle.js"></script>
    <script src="assets/js/jquery.nice-select.min.js"></script>
    <script src="assets/js/venobox.min.js"></script>
    <script src="assets/js/backToTop.js"></script>
    <script src="assets/js/jquery.meanmenu.min.js"></script>
    <script src="assets/js/imagesloaded.pkgd.min.js"></script>
    <script src="assets/js/waypoints.min.js"></script>
    <script src="assets/js/jquery.counterup.min.js"></script>
    <script src="assets/js/owl.carousel.min.js"></script>
    <script src="assets/js/jquery.magnific-popup.min.js"></script>
    <script src="assets/js/ajax-form.js"></script>
    <script src="assets/js/wow.min.js"></script>
    <script src="assets/js/main.js"></script>
</body>

</html>