<?php
$usage=72;
$payment;
if($usage<50){
   $payment= $usage*500;
   echo "total payment:".$payment." Reil <br>"; 
}else if($usage<=70){
    $payment=$usage*650;
    echo "total payment:".$payment." Reil <br>"; 

}else if($usage<=100){
    $payment=$usage*750;
    echo "total payment:".$payment." Reil <br>";
}else if($usage<=150){
    $payment=$usage*950;
    echo "total payment:".$payment." Reil <br>";
}else if($usage<=200){
    $payment=$usage*1200;
    echo "total payment:".$payment." Reil <br>";
}else{

$payment=$usage*1500;
    echo "total payment:".$payment." Reil <br>";
}







?>