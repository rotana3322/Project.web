<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <h2>Loop</h2>
    <table border="1" cellpadding="10">
        <tr>
            <th>ID</th>
            <th>Student</th>
            <th>Phone</th>
            <th>Email</th>
        </tr>
        <tr>
            <td>1</td>
            <td>Sok SanTran</td>
            <td>09443743</td>
            <td>san@gmail.com</td>
        </tr>
         <?php
         $i = 1;
         while($i <=10){
            echo '<tr>';
                echo '<td>Beltei-'.$i. '</td>';
                echo '<td>Sok SanTran</td>';
                echo '<td>09443743</td>';
                echo '<td>san@gmail.com</td>';
            echo '</tr>';
            $i++;
         }
         ?>
    </table>
    <ul>
    <?php
     $i = 1;
     while($i <= 10){
        echo '<li>Lesson '.$i. '</li>';
        $i++;
     }
     ?>
     </ul>
     <select name="" id="">
        <?php
         $x=1;
         while($x <= 31){
            echo '<option value="">'.$x. '</option>';
            $x++;
         }
         ?>
     </select>

     <?php
      $y=10;
      while($y > 0){
        echo "Value Y: ". $y . "<br>";
        $y--;
      }
      ?>
      
</body>
</html>