<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <form action="abc.php" method="post">
        Username: <input type="text" name="user" id="user"> <br>
        Password: <input type="password" name="pass" id="pass"> <br>
        Email: <input type="email" name="email" id="email"> <br>
        Address: <textarea name="address" row="5" cols="20"></textarea> <br>
        Gender:
        <input type="radio" name="gender" value="m"> Male
        <input type="radio" name="gender" value="f"> Female <br>
        Department:
        <select name="depart" id="">
            <option value="1">IT</option>
            <option value="2">Tour</option>
            <option value="3">English</option>
            <option value="4">Php</option>
        </select>

        <br>
        subjects:
        <input type="checkbox" name="chk1" value="web">Web Development
        <input type="checkbox" name="chk2" value="program">Programming
        <input type="checkbox" name="chk3" value="network">Networking

        <br>
        <input type="submit" name="submit" value="save">
    </form>
</body>
</html>