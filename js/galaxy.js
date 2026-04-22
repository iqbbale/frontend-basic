// function createGalaxy() {
//   const orbit1 = document.getElementById("orbit1");
//   const orbit2 = document.getElementById("orbit2");
//   const orbit3 = document.getElementById("orbit3");

//   // Create spiral arms and stars for each orbit
//   createSpiralArm(orbit1, 4);
//   createSpiralArm(orbit2, 5);
//   createSpiralArm(orbit3, 6);

//   createStars(orbit1, 30, 150);
//   createStars(orbit2, 50, 225);
//   createStars(orbit3, 70, 300);
// }

// function createSpiralArm(orbit, count) {
//   for (let i = 0; i < count; i++) {
//     const arm = document.createElement("div");
//     arm.className = "spiral-arm";
//     const angle = (360 / count) * i;
//     arm.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
//     orbit.appendChild(arm);
//   }
// }

// function createStars(orbit, count, radius) {
//   for (let i = 0; i < count; i++) {
//     const star = document.createElement("div");
//     star.className = Math.random() > 0.7 ? "star bright" : "star";

//     const angle = Math.random() * Math.PI * 2; //ini untuk menentukan sudut acak dari 0-360 derajat dalam radiant
//     const distance = Math.random() * radius; // jarak dari tengah sejauh radius
//     const x = Math.cos(angle) * distance;
//     const y = Math.sin(angle) * distance;

//     star.style.left = `calc(50% + ${x}px)`;
//     star.style.top = `calc(50% + ${y}px)`;
//     star.style.animationDelay = `${Math.random() * 2}s`;

//     orbit.appendChild(star);
//   }
// }

function createGalaxy() {
  const orbit1 = document.getElementById("orbit1");
  const orbit2 = document.getElementById("orbit2");
  const orbit3 = document.getElementById("orbit3");

  createSpiral(orbit1, 4);
  createSpiral(orbit2, 5);
  createSpiral(orbit3, 6);

  createStar(orbit1, 30, 150);
  createStar(orbit2, 50, 225);
  createStar(orbit3, 70, 300);
}

function createSpiral(orbit, count) {
  for (let i = 0; i < count; i++) {
    const arm = document.createElement("div");
    arm.className = "spiral-arm";
    const angle = (360 / count) * i;
    arm.style.transform = `translate(-50%,-50%) rotate(${angle}deg)`;
    orbit.appendChild(arm);
  }
}

function createStar(orbit, count, radius) {
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = Math.random() > 0.7 ? "star bright" : "star";

    const angle = Math.random() * Math.PI * 2;
    const distance = Math.random() * radius;

    const x = Math.cos(angle) * distance;
    const y = Math.sin(angle) * distance;

    star.style.left = `calc(50% + ${x}px)`;
    star.style.top = `calc(50% + ${y}px)`;
    star.style.animationDuration = `${Math.random() * 2}s`;

    orbit.appendChild(star);
  }
}
