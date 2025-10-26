// === Scene setup ===
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('game'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setClearColor(0x000000);
renderer.shadowMap.enabled = true;

// === Lighting ===
const light = new THREE.PointLight(0x00ff00, 2, 100);
light.position.set(10, 10, 10);
scene.add(light);

// === Grid ===
const gridHelper = new THREE.GridHelper(40, 40, 0x007700, 0x003300);
scene.add(gridHelper);

// === Snake setup ===
const cubeGeometry = new THREE.BoxGeometry(1, 1, 1);
const snakeMaterial = new THREE.MeshStandardMaterial({ color: 0x00ff00 });
let snake = [new THREE.Mesh(cubeGeometry, snakeMaterial)];
scene.add(snake[0]);

// === Food setup ===
let foodMaterial = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0x440000 });
let food = new THREE.Mesh(cubeGeometry, foodMaterial);
scene.add(food);

function randomPosition() {
  return Math.floor(Math.random() * 20 - 10);
}
food.position.set(randomPosition(), 0.5, randomPosition());

// === Movement and Game Logic ===
let dir = { x: 0, y: 0, z: -1 };
let speed = 200;
let score = 0;
let level = 1;

window.addEventListener('keydown', (e) => {
  switch (e.code) {
    case 'ArrowUp': if (dir.z === 0) dir = { x: 0, y: 0, z: -1 }; break;
    case 'ArrowDown': if (dir.z === 0) dir = { x: 0, y: 0, z: 1 }; break;
    case 'ArrowLeft': if (dir.x === 0) dir = { x: -1, y: 0, z: 0 }; break;
    case 'ArrowRight': if (dir.x === 0) dir = { x: 1, y: 0, z: 0 }; break;
  }
});

function gameLoop() {
  const head = snake[0].clone();
  head.position.x += dir.x;
  head.position.z += dir.z;
  snake.unshift(head);
  scene.add(head);

  if (head.position.distanceTo(food.position) < 1) {
    score++;
    if (score % 5 === 0) {
      level++;
      speed = Math.max(100, speed - 20);
    }
    food.position.set(randomPosition(), 0.5, randomPosition());
  } else {
    const tail = snake.pop();
    scene.remove(tail);
  }

  document.getElementById('score').innerText = `Score: ${score} | Level: ${level}`;
  camera.position.x = head.position.x + 10;
  camera.position.z = head.position.z + 10;
  camera.lookAt(head.position);

  renderer.render(scene, camera);

  if (Math.abs(head.position.x) > 20 || Math.abs(head.position.z) > 20) {
    alert(`Game Over! Final score: ${score}`);
    location.reload();
  } else {
    setTimeout(() => requestAnimationFrame(gameLoop), speed);
  }
}

camera.position.set(10, 15, 10);
camera.lookAt(0, 0, 0);
requestAnimationFrame(gameLoop);
