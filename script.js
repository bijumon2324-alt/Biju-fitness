// ==========================================
// BIJU FITNESS - ROBUST 3D HERO
// Compatible with the Three.js r128 CDN used in index.html
// ==========================================

const canvas = document.getElementById("scene");

if (canvas && window.THREE) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
  camera.position.set(0, 0.15, 8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);

  const green = 0xb7ff19;
  const dark = 0x151914;
  const black = 0x050605;

  const bodyMaterial = new THREE.MeshStandardMaterial({
    color: green,
    metalness: 0.5,
    roughness: 0.3,
    emissive: green,
    emissiveIntensity: 0.18
  });

  const darkMaterial = new THREE.MeshStandardMaterial({
    color: dark,
    metalness: 0.75,
    roughness: 0.25
  });

  const jointMaterial = new THREE.MeshStandardMaterial({
    color: black,
    metalness: 0.8,
    roughness: 0.2
  });

  const group = new THREE.Group();
  group.position.y = 0.05;
  group.scale.set(1.22, 1.22, 1.22);
  scene.add(group);

  // ------------------------------------------
  // Helpers
  // ------------------------------------------

  function cylinder(radius, height, material) {
    return new THREE.Mesh(
      new THREE.CylinderGeometry(
        radius,
        radius * 1.08,
        height,
        18
      ),
      material
    );
  }

  function sphere(radius, material) {
    return new THREE.Mesh(
      new THREE.SphereGeometry(radius, 20, 14),
      material
    );
  }

  function addLimb(
    x,
    y,
    z,
    length,
    angle,
    material = bodyMaterial,
    radius = 0.16
  ) {
    const limb = cylinder(radius, length, material);

    limb.position.set(x, y, z);
    limb.rotation.z = angle;

    group.add(limb);

    return limb;
  }

  // ------------------------------------------
  // Stylized Athletic Figure
  // ------------------------------------------

  // Torso
  const torso = new THREE.Mesh(
    new THREE.CylinderGeometry(0.58, 0.72, 1.65, 20),
    bodyMaterial
  );

  torso.scale.z = 0.62;
  torso.position.y = 0.05;

  group.add(torso);

  // Chest
  const chest = new THREE.Mesh(
    new THREE.SphereGeometry(0.68, 24, 16),
    bodyMaterial
  );

  chest.scale.set(1, 0.55, 0.62);
  chest.position.set(0, 0.42, 0.02);

  group.add(chest);

  // Head
  const head = sphere(0.38, darkMaterial);

  head.position.set(0, 1.43, 0);

  group.add(head);

  // Neck
  const neck = cylinder(0.16, 0.3, jointMaterial);

  neck.position.y = 1.08;

  group.add(neck);

  // Shoulders
  const shoulderL = sphere(0.25, bodyMaterial);
  shoulderL.position.set(-0.66, 0.58, 0);

  group.add(shoulderL);

  const shoulderR = sphere(0.25, bodyMaterial);
  shoulderR.position.set(0.66, 0.58, 0);

  group.add(shoulderR);

  // Arms
  addLimb(
    -0.78,
    0.12,
    0,
    1.02,
    -0.48,
    bodyMaterial,
    0.15
  );

  addLimb(
    0.78,
    0.12,
    0,
    1.02,
    0.48,
    bodyMaterial,
    0.15
  );

  // Hands
  const handL = sphere(0.17, darkMaterial);
  handL.position.set(-1.18, -0.30, 0);

  group.add(handL);

  const handR = sphere(0.17, darkMaterial);
  handR.position.set(1.18, -0.30, 0);

  group.add(handR);

  // Waist
  const waist = cylinder(0.48, 0.38, darkMaterial);

  waist.position.y = -0.92;

  group.add(waist);

  // Legs
  addLimb(
    -0.34,
    -1.45,
    0,
    1.25,
    -0.08,
    bodyMaterial,
    0.2
  );

  addLimb(
    0.34,
    -1.45,
    0,
    1.25,
    0.08,
    bodyMaterial,
    0.2
  );

  // Shoes
  const shoeL = new THREE.Mesh(
    new THREE.BoxGeometry(0.42, 0.18, 0.68),
    darkMaterial
  );

  shoeL.position.set(-0.40, -2.10, 0.08);

  group.add(shoeL);

  const shoeR = shoeL.clone();

  shoeR.position.x = 0.40;

  group.add(shoeR);

  // ------------------------------------------
  // Energy Rings
  // ------------------------------------------

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: green,
    transparent: true,
    opacity: 0.7
  });

  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(
      2.05,
      0.018,
      8,
      160
    ),
    ringMaterial
  );

  ring.rotation.x = Math.PI / 2.4;
  ring.position.y = -0.25;

  group.add(ring);

  const ring2 = new THREE.Mesh(
    new THREE.TorusGeometry(
      1.65,
      0.012,
      8,
      140
    ),
    new THREE.MeshBasicMaterial({
      color: green,
      transparent: true,
      opacity: 0.42
    })
  );

  ring2.rotation.x = -Math.PI / 3;
  ring2.rotation.y = 0.4;
  ring2.position.y = 0.2;

  group.add(ring2);

  // ------------------------------------------
  // Particles
  // ------------------------------------------

  const particles = new THREE.Group();

  const particleMaterial = new THREE.MeshBasicMaterial({
    color: green,
    transparent: true,
    opacity: 0.45
  });

  for (let i = 0; i < 80; i++) {

    const p = new THREE.Mesh(
      new THREE.SphereGeometry(
        0.018,
        6,
        6
      ),
      particleMaterial
    );

    const angle = Math.random() * Math.PI * 2;

    const radius =
      2.15 + Math.random() * 1.25;

    p.position.set(
      Math.cos(angle) * radius,
      (Math.random() - 0.5) * 3.8,
      Math.sin(angle) * radius
    );

    particles.add(p);
  }

  scene.add(particles);

  // ------------------------------------------
  // Lighting
  // ------------------------------------------

  scene.add(
    new THREE.AmbientLight(
      0xffffff,
      0.75
    )
  );

  const greenLight = new THREE.PointLight(
    green,
    16,
    10
  );

  greenLight.position.set(
    2,
    2.5,
    4
  );

  scene.add(greenLight);

  const fillLight = new THREE.PointLight(
    0xffffff,
    3,
    8
  );

  fillLight.position.set(
    -2,
    1,
    3
  );

  scene.add(fillLight);

  // ------------------------------------------
  // Responsive Sizing
  // ------------------------------------------

  function resizeScene() {

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    if (!width || !height) return;

    renderer.setSize(
      width,
      height,
      false
    );

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    // Mobile
    if (width < 500) {

      group.scale.set(
        1.12,
        1.12,
        1.12
      );

      camera.position.z = 7.4;

    } else {

      group.scale.set(
        1.22,
        1.22,
        1.22
      );

      camera.position.z = 8;
    }
  }

  window.addEventListener(
    "resize",
    resizeScene
  );

  resizeScene();

  // ------------------------------------------
  // Mouse / Touch Interaction
  // ------------------------------------------

  let mouseX = 0;
  let mouseY = 0;

  window.addEventListener(
    "pointermove",
    (event) => {

      mouseX =
        (event.clientX /
          window.innerWidth -
          0.5) * 0.65;

      mouseY =
        (event.clientY /
          window.innerHeight -
          0.5) * 0.3;
    }
  );

  // ------------------------------------------
  // Animation
  // ------------------------------------------

  function animate(timestamp) {

    requestAnimationFrame(animate);

    const time =
      timestamp * 0.001;

    group.rotation.y +=
      (
        mouseX * 0.35 +
        Math.sin(time * 0.55) * 0.08 -
        group.rotation.y
      ) * 0.035;

    group.rotation.x +=
      (
        mouseY * 0.15 -
        group.rotation.x
      ) * 0.035;

    ring.rotation.z =
      time * 0.32;

    ring2.rotation.z =
      -time * 0.22;

    particles.rotation.y =
      time * 0.055;

    // Gentle floating motion
    group.position.y =
      0.05 +
      Math.sin(time * 1.4) * 0.06;

    renderer.render(
      scene,
      camera
    );
  }

  requestAnimationFrame(animate);
}

// ------------------------------------------
// Mobile Navigation
// ------------------------------------------

const menuButton =
  document.querySelector(".menu");

const navigation =
  document.querySelector(".navbar nav");

if (menuButton && navigation) {

  menuButton.addEventListener(
    "click",
    () => {

      const open =
        navigation.classList.toggle(
          "mobile-open"
        );

      navigation.style.display =
        open ? "flex" : "none";

      navigation.style.position =
        "absolute";

      navigation.style.top =
        "70px";

      navigation.style.left =
        "0";

      navigation.style.right =
        "0";

      navigation.style.padding =
        "20px";

      navigation.style.background =
        "rgba(8,10,8,.98)";

      navigation.style.flexDirection =
        "column";

      navigation.style.gap =
        "20px";

      navigation.style.borderBottom =
        "1px solid rgba(255,255,255,.1)";
    }
  );

  document
    .querySelectorAll(
      ".navbar nav a"
    )
    .forEach((link) => {

      link.addEventListener(
        "click",
        () => {

          if (window.innerWidth <= 800) {

            navigation.classList.remove(
              "mobile-open"
            );

            navigation.style.display =
              "none";
          }
        }
      );
    });
}
