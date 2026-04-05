<?php
$umur = 16;
    
if ($umur < 13) {
    echo "Anda masih anak-anak.";
} elseif ($umur >= 13 && $umur < 17) {
    echo "Anda sudah remaja.";
} else {
    echo "Anda sudah dewasa.";
}
?>