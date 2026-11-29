// ==========================================
// BIJU FITNESS - 3D WEBSITE JAVASCRIPT
// ==========================================

// Get the 3D canvas
const canvas = document.getElementById("scene");

// ==========================================
// THREE.JS SETUP
// ==========================================

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  38,
  1,
  0.1,
  100
);

camera.position.set(0, 0.2, 7);

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  antialias: true,
  alpha: true
});

renderer.setPixelRatio(
  Math.min(window.devicePixelRatio, 2)
);


// ==========================================
// MAIN 3D GROUP
// ==========================================

const group = new THREE.Group();

scene.add(group);


// ==========================================
// MATERIALS
// ==========================================

const neonGreen = 0xb7ff19;
const darkMetal = 0x111411;

const bodyMaterial = new THREE.MeshStandardMaterial({
  color: neonGreen,
  metalness: 0.55,
  roughness: 0.28,
  emissive: neonGreen,
  emissiveIntensity: 0.16
});

const darkMaterial = new THREE.MeshStandardMaterial({
  color: darkMetal,
  metalness: 0.8,
  roughness: 0.25
});


// ==========================================
// 3D FITNESS FIGURE
// ==========================================

// Body
const torso = new THREE.Mesh(
  new THREE.CapsuleGeometry(
    0.65,
    1.7,
    8,
    18
  ),
  bodyMaterial
);

torso.scale.set(
  0.72,
  1.15,
  0.5
);

torso.position.y = -0.05;

group.add(torso);


// Head
const head = new THREE.Mesh(
  new THREE.SphereGeometry(
    0.42,
    24,
    16
  ),
  darkMaterial
);

head.position.set(
  0.05,
  1.55,
  0
);

group.add(head);


// ==========================================
// BODY LIMBS
// ==========================================

function createLimb(
  x,
  y,
  z,
  scaleX,
  scaleY,
  scaleZ,
  rotation
) {

  const limb = new THREE.Mesh(
    new THREE.CapsuleGeometry(
      0.18,
      1.1,
      6,
      12
    ),
    bodyMaterial
  );

  limb.position.set(
    x,
    y,
    z
  );

  limb.rotation.z = rotation;

  limb.scale.set(
    scaleX,
    scaleY,
    scaleZ
  );

  group.add(limb);

  return limb;
}


// Left arm
createLimb(
  -0.72,
  0.45,
  0,
  0.9,
  1.15,
  0.9,
  -0.55
);


// Right arm
createLimb(
  0.78,
  0.55,
  0,
  0.9,
  1.15,
  0.9,
  0.55
);


// Left leg
createLimb(
  -0.45,
  -1.55,
  0,
  0.95,
  1.35,
  0.95,
  -0.12
);


// Right leg
createLimb(
  0.45,
  -1.55,
  0,
  0.95,
  1.35,
  0.95,
  0.12
);


// ==========================================
// GLOWING ENERGY RINGS
// ==========================================

const ring = new THREE.Mesh(
  new THREE.TorusGeometry(
    2.05,
    0.018,
    8,
    160
  ),
  new THREE.MeshBasicMaterial({
    color: neonGreen,
    transparent: true,
    opacity: 0.65
  })
);

ring.rotation.x = Math.PI / 2.4;

ring.position.y = -0.15;

group.add(ring);


// Second ring

const ring2 = ring.clone();

ring2.scale.set(
  0.82,
  0.82,
  0.82
);

ring2.rotation.x = -Math.PI / 3;

ring2.rotation.y = 0.4;

group.add(ring2);


// ==========================================
// FLOATING PARTICLES
// ==========================================

const particles = new THREE.Group();

for (let i = 0; i < 90; i++) {

  const particle = new THREE.Mesh(
    new THREE.SphereGeometry(
      0.018,
      6,
      6
    ),
    new THREE.MeshBasicMaterial({
      color: neonGreen,
      transparent: true,
      opacity: 0.45
    })
  );

  const angle =
    Math.random() *
    Math.PI *
    2;

  const radius =
    2.1 +
    Math.random() *
    1.4;

  particle.position.set(
    Math.cos(angle) * radius,
    (Math.random() - 0.5) * 3.8,
    Math.sin(angle) * radius
  );

  particles.add(particle);
}

scene.add(particles);


// ==========================================
// LIGHTING
// ==========================================

const ambientLight =
  new THREE.AmbientLight(
    0xffffff,
    0.7
  );

scene.add(ambientLight);


const greenLight =
  new THREE.PointLight(
    neonGreen,
    18,
    9
  );

greenLight.position.set(
  2,
  2,
  3
);

scene.add(greenLight);


// ==========================================
// RESPONSIVE CANVAS
// ==========================================

function resizeScene() {

  const width =
    canvas.clientWidth;

  const height =
    canvas.clientHeight;

  if (!width || !height) {
    return;
  }

  renderer.setSize(
    width,
    height,
    false
  );

  camera.aspect =
    width / height;

  camera.updateProjectionMatrix();
}

window.addEventListener(
  "resize",
  resizeScene
);

resizeScene();


// ==========================================
// MOUSE / TOUCH INTERACTION
// ==========================================

let mouseX = 0;
let mouseY = 0;

window.addEventListener(
  "pointermove",
  function (event) {

    mouseX =
      (event.clientX /
        window.innerWidth -
        0.5) * 0.7;

    mouseY =
      (event.clientY /
        window.innerHeight -
        0.5) * 0.35;
  }
);


// ==========================================
// ANIMATION
// ==========================================

function animate(time) {

  requestAnimationFrame(
    animate
  );

  const seconds =
    time * 0.001;


  // Smooth figure movement

  group.rotation.y +=
    (
      0.25 +
      mouseX * 0.25 -
      group.rotation.y
    ) * 0.025;


  group.rotation.x +=
    (
      mouseY * 0.18 -
      group.rotation.x
    ) * 0.025;


  // Energy ring rotation

  ring.rotation.z =
    seconds * 0.25;

  ring2.rotation.z =
    -seconds * 0.18;


  // Particle movement

  particles.rotation.y =
    seconds * 0.05;


  // Render

  renderer.render(
    scene,
    camera
  );
}

animate(0);


// ==========================================
// MOBILE MENU
// ==========================================

const menuButton =
  document.querySelector(".menu");

const navigation =
  document.querySelector(".navbar nav");

if (menuButton && navigation) {

  menuButton.addEventListener(
    "click",
    function () {

      if (
        navigation.style.display ===
        "flex"
      ) {

        navigation.style.display =
          "none";

      } else {

        navigation.style.display =
          "flex";

        navigation.style.position =
          "absolute";

        navigation.style.top =
          "76px";

        navigation.style.left =
          "0";

        navigation.style.right =
          "0";

        navigation.style.padding =
          "20px";

        navigation.style.background =
          "#080a08";

        navigation.style.flexDirection =
          "column";

        navigation.style.zIndex =
          "100";
      }
    }
  );
}


// ==========================================
// CLOSE MOBILE MENU AFTER CLICK
// ==========================================

const navLinks =
  document.querySelectorAll(
    ".navbar nav a"
  );

navLinks.forEach(
  function (link) {

    link.addEventListener(
      "click",
      function () {

        if (
          window.innerWidth <= 800
        ) {

          navigation.style.display =
            "none";
        }
      }
    );
  }
);
