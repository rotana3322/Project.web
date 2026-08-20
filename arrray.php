<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    
    <?php
       $name = ['Iphone','Nokia','Samsung','Oppo','Vivo','Yaha'];

     ?>
     
     Brand:
     <select name="" id="">
        <?php
          foreach($name as $brand){
            echo '<option value="">'.$brand.'</option>';
          }

        ?>
     </select>
</body>
</html>