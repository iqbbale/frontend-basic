// 3D Blockchain Cubes
const cubes3D = [];

function create3DBlockchain() {
  const container = document.getElementById("blockchain3D");

  for (let i = 0; i < 6; i++) {
    const cube = document.createElement("div");
    cube.className = "cube-3d";

    // Create 6 faces for each cube
    const faces = ["front", "back", "right", "left", "top", "bottom"];
    faces.forEach((face) => {
      const faceDiv = document.createElement("div");
      faceDiv.className = `cube-face cube-${face}`;

      const cubeId = document.createElement("div");
      cubeId.className = "cube-id";
      cubeId.textContent = `#${i + 1}`;

      const cubeHash = document.createElement("div");
      cubeHash.className = "cube-hash";
      cubeHash.textContent = generateHash();

      faceDiv.appendChild(cubeId);
      faceDiv.appendChild(cubeHash);
      cube.appendChild(faceDiv);
    });

    cube.addEventListener("click", () => verifyCube(i));
    container.appendChild(cube);
    cubes3D.push(cube);
  }

  // Auto verify cubes
  setInterval(() => {
    if (Math.random() > 0.6) {
      const randomCube = Math.floor(Math.random() * cubes3D.length);
      verifyCube(randomCube);
    }
  }, 3000);
}

function verifyCube(index) {
  const cube = cubes3D[index];
  cube.classList.add("active");

  setTimeout(() => {
    cube.classList.remove("active");
  }, 1000);
}

function generateHash() {
  const chars = "0123456789abcdef";
  let hash = "";
  for (let i = 0; i < 8; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)];
  }
  return hash;
}

// Initialize 3D blockchain
window.addEventListener("DOMContentLoaded", () => {
  create3DBlockchain();
});