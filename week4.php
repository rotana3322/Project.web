<?php

$php=80;
$eng=65;
$java=80;
$net=60;
$design=70;
$total=$php+$eng+$java+$net+$design;
$average=$total/5;
if($average >= 90){
    echo "You got: A";
}else if($average >= 80){
    echo "You got: B";
}else if($average >= 70){
    echo "You got: C";
}else if($average >= 60){
    echo "You got: D";
}else if($average >= 50){
    echo "You got: E";
}else{
    echo "You got: F";
}
echo""."<br>";
echo "Total score:".$total."<br>";
echo "Average    :".$average."<br> ";
?>