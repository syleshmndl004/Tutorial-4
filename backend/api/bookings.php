<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once '../config/db.php';

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        $id      = isset($_GET['id'])      ? intval($_GET['id'])      : null;
        $user_id = isset($_GET['user_id']) ? intval($_GET['user_id']) : null;

        if ($id) {
            $stmt = $conn->prepare("SELECT * FROM bookings WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $booking = $result->fetch_assoc();
            echo json_encode($booking ?: ['error' => 'Booking not found']);
        } elseif ($user_id) {
            $stmt = $conn->prepare(
                "SELECT b.*, p.name AS package_name, p.destination, p.image_url
                 FROM bookings b
                 JOIN packages p ON b.package_id = p.id
                 WHERE b.user_id = ?
                 ORDER BY b.created_at DESC"
            );
            $stmt->bind_param("i", $user_id);
            $stmt->execute();
            $result = $stmt->get_result();
            $bookings = [];
            while ($row = $result->fetch_assoc()) {
                $bookings[] = $row;
            }
            echo json_encode($bookings);
        } else {
            $result = $conn->query(
                "SELECT b.*, p.name AS package_name, p.destination
                 FROM bookings b
                 JOIN packages p ON b.package_id = p.id
                 ORDER BY b.created_at DESC"
            );
            $bookings = [];
            while ($row = $result->fetch_assoc()) {
                $bookings[] = $row;
            }
            echo json_encode($bookings);
        }
        break;

    case 'POST':
        $data         = json_decode(file_get_contents('php://input'), true);
        $user_id      = isset($data['user_id'])      ? intval($data['user_id'])      : null;
        $package_id   = isset($data['package_id'])   ? intval($data['package_id'])   : null;
        $travel_date  = isset($data['travel_date'])  ? trim($data['travel_date'])     : '';
        $num_travellers = isset($data['num_travellers']) ? intval($data['num_travellers']) : 1;
        $total_price  = isset($data['total_price'])  ? floatval($data['total_price']) : 0;
        $special_requests = isset($data['special_requests']) ? trim($data['special_requests']) : '';

        if (!$package_id || !$travel_date || $total_price <= 0) {
            http_response_code(400);
            echo json_encode(['error' => 'Package ID, travel date, and total price are required.']);
            break;
        }

        $stmt = $conn->prepare(
            "INSERT INTO bookings (user_id, package_id, travel_date, num_travellers, total_price, special_requests, status)
             VALUES (?, ?, ?, ?, ?, ?, 'Confirmed')"
        );
        $stmt->bind_param("iisids", $user_id, $package_id, $travel_date, $num_travellers, $total_price, $special_requests);
        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode(['message' => 'Booking confirmed.', 'id' => $conn->insert_id]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create booking.']);
        }
        break;

    case 'PUT':
        // Update booking status (e.g., cancel)
        $id     = isset($_GET['id']) ? intval($_GET['id']) : null;
        $data   = json_decode(file_get_contents('php://input'), true);
        $status = isset($data['status']) ? trim($data['status']) : '';

        if (!$id || !$status) {
            http_response_code(400);
            echo json_encode(['error' => 'Booking ID and status are required.']);
            break;
        }

        $allowed = ['Confirmed', 'Pending', 'Cancelled'];
        if (!in_array($status, $allowed)) {
            http_response_code(400);
            echo json_encode(['error' => 'Invalid status value.']);
            break;
        }

        $stmt = $conn->prepare("UPDATE bookings SET status = ? WHERE id = ?");
        $stmt->bind_param("si", $status, $id);
        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Booking updated.']);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Booking not found.']);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? intval($_GET['id']) : null;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Booking ID is required.']);
            break;
        }
        $stmt = $conn->prepare("DELETE FROM bookings WHERE id = ?");
        $stmt->bind_param("i", $id);
        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Booking deleted.']);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Booking not found.']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed.']);
}

$conn->close();
?>