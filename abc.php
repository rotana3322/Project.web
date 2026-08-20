<?php

if(isset($_POST['submit'])){
    // echo "Get username: " . $_POST['user'] . "<br>";
    // echo "Get password: " . $_POST['pass'] . "<br>";
    // echo "Get email: " . $_POST['email'] . "<br>";



    echo "Get username: " . $_REQUEST['user'] . "<br>";
    echo "Get password: " . $_REQUEST['pass'] . "<br>";
    echo "Get email: " . $_REQUEST['email'] . "<br>";
    echo "Get address: " . $_REQUEST['address'] . "<br>";
    echo "Get gender: " . $_REQUEST['gender'] . "<br>";
    echo "Get department ID: " . $_REQUEST['depart'] . "<br>";
    echo "Get subject 1: " . $_REQUEST['chk1'] . "<br>";
    echo "Get subject 2: " . $_REQUEST['chk2'] . "<br>";
    echo "Get subject 3: " . $_REQUEST['chk3'] . "<br>";
    }
    ?>