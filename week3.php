<?php
    $txt1="Happy Khmer New Year";
    $ch="This year 2020!";

    echo $txt1.":".$ch;
    $txt2="Happy Khmer New Year";
    echo strlen($txt2);
    echo "<br>";
    echo strlen("Hello world!")."<br>";
    echo strpos("I love php too!","php")."<br>";
    echo str_replace("php","My SQL","I love php too!")."<br>";
    echo substr("Hello world !" ,6,4)."<br>";
    $d="6-7-2026";
    $day=substr($d,0,1);
    $m=substr($d,2,1);
    $y=substr($d,4,4);
    echo $y."-".$m."-".$day."<br>";
    echo strtolower("I LOVE php TOO!")."<br>";
    echo strtoupper("I LOVE php TOO!")."<br>";
    $myString="hello";
    echo ucfirst($myString)."<br>";
    echo trim($myString);
?>