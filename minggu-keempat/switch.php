<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=, initial-scale=1.0">
    <title>Document</title>
</head>
<body>
    <?php
    $pilihan = 2;

    switch ($pilihan) {
        case 1:
            echo "Anda memilih menu: Nasi Goreng";
            break;
        case 2:
            echo "Anda memilih menu: Mie Ayam";
            break;
        case 3:
            echo "Anda memilih menu: Sate Ayam";
            break;
        default:
            echo "Pilihan tidak valid";
    }
    ?>
</body>
</html>