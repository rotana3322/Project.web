<?php
$math_score_1=70;
$math_score_2=51;
echo "total score:".($math_score_1+$math_score_2)."<br>";
$x=10;
$x++;
echo "value x:" . $x;
echo "<br>";
$y=20;
 $x+=$y;
echo "result :$x";
echo "recult :".(($x!=$y)&&($x>10));
//T&&F=>F
echo "recult :".(($x>=$y)&&($x<10));
//F&&T=>F
echo "recult :".(($x>=$y)&&($x>10));
//F&&F=>F
echo "recult :".(($x<=$y)&&($x<10));
//t&&T=>T



//T||F=>T
//F||T=>T
//T&&T=>T
//F&&F=>F
?>