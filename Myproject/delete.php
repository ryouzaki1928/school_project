<?php
session_start();
if (!isset($_SESSION['logged_in']) || $_SESSION['logged_in'] !== true) {
    header('Location: login.html');
    exit;
}

if (isset($_GET['file'])) {
    $file = $_GET['file'];
    $file_path = "uploads/" . $file;

    if (file_exists($file_path)) {
        unlink($file_path);
        echo "File deleted successfully.";
    } else {
        echo "File not found.";
    }
}
?>
