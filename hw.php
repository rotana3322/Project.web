<!DOCTYPE html>
<html>
<head>
    <title>Admin Input</title>
</head>
<body>
    <form action="user1.php" method="POST">
        Student Name: <input type="text" name="name"><br><br>
        Student ID: <input type="text" name="id"><br><br>
        Age: <input type="number" name="age"><br><br>
        
        Gender: 
        <input type="radio" name="gender" value="Male" checked> Male
        <input type="radio" name="gender" value="Female"> Female
        <br><br>
        
        PHP Score: <input type="number" name="php"><br><br>
        ENG Score: <input type="number" name="eng"><br><br>
        JAVA Score: <input type="number" name="java"><br><br>
        NET Score: <input type="number" name="net"><br><br>
        DESIGN Score: <input type="number" name="design"><br><br>
        
        <input type="submit" name="submit" value="Submit">
    </form>
</body>
    
</html>