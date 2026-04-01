<?php
require "db.php";
$result = $connection->query("SELECT id, title, poster, release_date FROM events ORDER BY release_date DESC");
$items = [];
while ($row = $result->fetch_assoc()) {
    $items[] = $row;
}
echo json_encode($items);
?>
