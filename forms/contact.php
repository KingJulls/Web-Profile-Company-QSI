<?php
header('Content-Type: application/json');

// Allow POST only
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    die(json_encode(['error' => 'Method Not Allowed']));
}

// Process form data
$data = [
    'name' => $_POST['name'] ?? 'No name',
    'email' => $_POST['email'] ?? 'No email',
    'message' => $_POST['message'] ?? 'No message'
];

// Save to file (for testing)
file_put_contents('form_data.txt', print_r($data, true));

// Send success response
echo json_encode(['success' => true, 'message' => 'Form received!']);
?>