<?php
if(isset($_POST['submit'])){
    $name = $_POST['name'];
    $id = $_POST['id'];
    $age = $_POST['age'];
    $gender = $_POST['gender'];
    
    $php = $_POST['php'];
    $eng = $_POST['eng'];
    $java = $_POST['java'];
    $net = $_POST['net'];
    $design = $_POST['design'];

    $total = $php + $eng + $java + $net + $design;
    $avg = $total / 5;

    if($avg >= 91 && $avg <= 100){
        $grade = "A";
    } elseif($avg >= 81){
        $grade = "B";
    } elseif($avg >= 71){
        $grade = "C";
    } elseif($avg >= 61){
        $grade = "D";
    } elseif($avg >= 50){
        $grade = "E";
    } else {
        $grade = "F";
    }

    echo "Get Name: ". $name ."<br>";
    echo "Get ID: ". $id ."<br>";
    echo "Get Age: ". $age ."<br>";
    echo "Get Gender: ". $gender ."<br>";
    echo "Get PHP Score: ". $php ."<br>";
    echo "Get ENG Score: ". $eng ."<br>";
    echo "Get JAVA Score: ". $java ."<br>";
    echo "Get NET Score: ". $net ."<br>";
    echo "Get DESIGN Score: ". $design ."<br>";
    echo "Get Total Score: ". $total ."<br>";
    echo "Get Average Score: ". $avg ."<br>";
    echo "Get Grade: ". $grade ."<br>";
}
?>