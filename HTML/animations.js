
// Set up canvas and context
const canvas = document.getElementById('my_canvas');
const context = canvas.getContext('2d');

// Define ball properties
let x = canvas.width / 5; // Ball's initial horizontal position
let y = canvas.height / 2; // Ball's initial vertical position
let radius = 20; // Ball's radius
let dx = 2; // Horizontal speed
let dy = 2; // Vertical speed

// Function to move the ball
function moveBall() {
    x += dx; // Update horizontal position
    y += dy; // Update vertical position

    // Check for collision with walls
    if (x + radius > canvas.width || x - radius < 0) {
        dx = -dx; // Reverse horizontal direction
    }
    if (y + radius > canvas.height || y - radius < 0) {
        dy = -dy; // Reverse vertical direction
    }
}

// Function to draw the ball
function drawBall() {
    context.clearRect(0, 0, canvas.width, canvas.height); // Clear canvas
    context.beginPath(); // Start a new path
    context.arc(x, y, radius, 1, Math.PI * 4); // Draw the ball
    context.fillStyle = 'green'; // Set ball color
    context.fill(); // Fill the ball
    context.closePath(); // Close the path
}

// Animation function
function animate() {
    moveBall(); // Move the ball
    drawBall(); // Draw the ball
    requestAnimationFrame(animate); // Call animate again for the next frame
}

// Start the animation
animate();