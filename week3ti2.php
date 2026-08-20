<?php 
$d=date("D");
if($d=="Fri"){
    echo " ngai ng ngai nh vai ah ster nos";

}else{
    echo "hrh ah ster"."<br>";
}

$dis=0.2;
$payment=65;
if($payment>=50){
    $payment = $payment-($payment*$dis);
}
echo "Total payment:".$payment."$ <br>";


?>