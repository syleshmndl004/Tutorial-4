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
        $id = isset($_GET['id']) ? intval($_GET['id']) : null;
        if ($id) {
            $stmt = $conn->prepare("SELECT * FROM packages WHERE id = ?");
            $stmt->bind_param("i", $id);
            $stmt->execute();
            $result = $stmt->get_result();
            $pkg = $result->fetch_assoc();
            echo json_encode($pkg ?: ['error' => 'Package not found']);
        } else {
            $category = isset($_GET['category']) ? trim($_GET['category']) : '';
            if ($category) {
                $stmt = $conn->prepare("SELECT * FROM packages WHERE category = ? ORDER BY id DESC");
                $stmt->bind_param("s", $category);
                $stmt->execute();
                $result = $stmt->get_result();
            } else {
                $result = $conn->query("SELECT * FROM packages ORDER BY id DESC");
            }
            $packages = [];
            while ($row = $result->fetch_assoc()) {
                $packages[] = $row;
            }
            echo json_encode($packages);
        }
        break;

    case 'POST':
        $data        = json_decode(file_get_contents('php://input'), true);
        $name        = isset($data['name'])        ? trim($data['name'])        : '';
        $destination = isset($data['destination']) ? trim($data['destination']) : '';
        $category    = isset($data['category'])    ? trim($data['category'])    : '';
        $price       = isset($data['price'])       ? floatval($data['price'])   : 0;
        $duration    = isset($data['duration'])    ? trim($data['duration'])    : '';
        $description = isset($data['description']) ? trim($data['description']) : '';
        $image_url   = isset($data['image_url'])   ? trim($data['image_url'])   : '';

        if (!$name || !$destination || !$price) {
            http_response_code(400);
            echo json_encode(['error' => 'Name, destination, and price are required.']);
            break;
        }

        $stmt = $conn->prepare(
            "INSERT INTO packages (name, destination, category, price, duration, description, image_url)
             VALUES (?, ?, ?, ?, ?, ?, ?)"
        );
        $stmt->bind_param("sssdsss", $name, $destination, $category, $price, $duration, $description, $image_url);
        if ($stmt->execute()) {
            http_response_code(201);
            echo json_encode(['message' => 'Package created.', 'id' => $conn->insert_id]);
        } else {
            http_response_code(500);
            echo json_encode(['error' => 'Failed to create package.']);
        }
        break;

    case 'PUT':
        $id   = isset($_GET['id']) ? intval($_GET['id']) : null;
        $data = json_decode(file_get_contents('php://input'), true);

        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Package ID is required.']);
            break;
        }

        $name        = isset($data['name'])        ? trim($data['name'])        : '';
        $destination = isset($data['destination']) ? trim($data['destination']) : '';
        $category    = isset($data['category'])    ? trim($data['category'])    : '';
        $price       = isset($data['price'])       ? floatval($data['price'])   : 0;
        $duration    = isset($data['duration'])    ? trim($data['duration'])    : '';
        $description = isset($data['description']) ? trim($data['description']) : '';
        $image_url   = isset($data['image_url'])   ? trim($data['image_url'])   : '';

        $stmt = $conn->prepare(
            "UPDATE packages SET name=?, destination=?, category=?, price=?, duration=?, description=?, image_url=?
             WHERE id=?"
        );
        $stmt->bind_param("sssdsssi", $name, $destination, $category, $price, $duration, $description, $image_url, $id);
        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Package updated.']);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Package not found or no changes made.']);
        }
        break;

    case 'DELETE':
        $id = isset($_GET['id']) ? intval($_GET['id']) : null;
        if (!$id) {
            http_response_code(400);
            echo json_encode(['error' => 'Package ID is required.']);
            break;
        }
        $stmt = $conn->prepare("DELETE FROM packages WHERE id = ?");
        $stmt->bind_param("i", $id);
        if ($stmt->execute() && $stmt->affected_rows > 0) {
            echo json_encode(['message' => 'Package deleted.']);
        } else {
            http_response_code(404);
            echo json_encode(['error' => 'Package not found.']);
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(['error' => 'Method not allowed.']);
}

$conn->close();
?>