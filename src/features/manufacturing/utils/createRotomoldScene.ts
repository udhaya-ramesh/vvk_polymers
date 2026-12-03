import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export type StageNumber = 1 | 2 | 3 | 4;

export interface StageDefinition {
  id: StageNumber;
  badge: string;
  title: string;
  shortTitle: string;
  desc: string;
  duration: number;
}

export const ROTO_STAGES: Record<StageNumber, StageDefinition> = {
  1: {
    id: 1,
    badge: 'STAGE 1/4 • CHARGE',
    title: '1. LLDPE Powder Charging',
    shortTitle: '1. Powder Charging',
    desc: 'Front 4-mold cluster unlatches along parting flanges while pre-weighed virgin LLDPE resin powder is loaded into each cavity.',
    duration: 7.5,
  },
  2: {
    id: 2,
    badge: 'STAGE 2/4 • 1× OVEN',
    title: '2. Single Oven (285°C, 1 Burner) & Bi-Axial Spin',
    shortTitle: '2. Oven & Bi-Axial Spin',
    desc: 'All 4 arms rotate simultaneously on perpendicular Major & Minor axes while the single refractory oven burner bakes molds at 285°C.',
    duration: 10.0,
  },
  3: {
    id: 3,
    badge: 'STAGE 3/4 • COOL',
    title: '3. Forced-Air Dual-Bay Cooling',
    shortTitle: '3. Forced-Air Cooling',
    desc: 'Left and rear dual-fork arms cool the hot aluminum shells under continuous bi-axial rotation so the 3-layer LLDPE tanks solidify without warp.',
    duration: 8.0,
  },
  4: {
    id: 4,
    badge: 'STAGE 4/4 • DEMOLD',
    title: '4. Clamshell Demolding & Extraction',
    shortTitle: '4. Clamshell Demolding',
    desc: 'Parting bolts unclamp and upper aluminum mold halves lift away to reveal finished 3-layer seamless ribbed water tanks.',
    duration: 7.5,
  },
};

export interface AnnotationSpec {
  id: string;
  code: string;
  title: string;
  desc: string;
  material: string;
  dim: string;
}

export interface ProjectedPin {
  data: AnnotationSpec;
  x: number;
  y: number;
  visible: boolean;
}

export type CameraViewPreset = 'overview' | 'arm1' | 'arm2' | 'arm3' | 'arm4' | 'cavity';

export interface RotomoldTelemetry {
  wallThicknessMM: number;
  activeMajorRPM: number;
  activeMinorRPM: number;
  stageProgressPct: number;
  explodePct: number;
}

export interface RotomoldController {
  setStage: (stage: StageNumber, resetTimer?: boolean) => void;
  setAutoCycle: (enabled: boolean) => void;
  setAutoRotate: (enabled: boolean) => void;
  setXrayMode: (enabled: boolean) => void;
  setShowLiner: (visible: boolean) => void;
  setMajorRPM: (rpm: number) => void;
  setMinorRPM: (rpm: number) => void;
  setManualExplode: (pct: number) => void;
  moveCameraPreset: (preset: CameraViewPreset) => void;
  dispose: () => void;
}

interface MoldInstance {
  root: THREE.Group;
  lowerHalf: THREE.Group;
  upperHalf: THREE.Group;
  innerLiner: THREE.Group;
  isOvenMold: boolean;
}

interface SceneCallbacks {
  onStageChange: (stage: StageNumber) => void;
  onAutoRotateChange: (enabled: boolean) => void;
  onTelemetry: (telemetry: RotomoldTelemetry) => void;
  onPinsUpdate: (pins: ProjectedPin[]) => void;
}

function createConcreteTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#27303f';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 4500; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const s = 1 + Math.random() * 3;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
      ctx.fillRect(x, y, s, s);
    }
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 512, 512);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  return tex;
}

function createBrushedAluminumTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 3000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      const len = 12 + Math.random() * 48;
      const alpha = 0.03 + Math.random() * 0.05;
      ctx.fillStyle =
        Math.random() > 0.5 ? `rgba(255,255,255,${alpha})` : `rgba(30,41,59,${alpha})`;
      ctx.fillRect(x, y, len, 1.2);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

export function createRotomoldScene(
  container: HTMLElement,
  callbacks: SceneCallbacks
): RotomoldController {
  const width = container.clientWidth || 960;
  const height = container.clientHeight || 640;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0b1220);
  scene.fog = new THREE.FogExp2(0x0b1220, 0.014);

  const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 160);
  camera.position.set(-1.5, 6.4, 18.2);

  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.minDistance = 3.5;
  controls.maxDistance = 36;
  controls.target.set(0.4, 3.3, 0.2);
  controls.autoRotate = false;
  controls.autoRotateSpeed = 0.9;

  // Lighting
  const ambientLight = new THREE.HemisphereLight(0xf1f5f9, 0x1e293b, 0.8);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfffbeb, 1.35);
  keyLight.position.set(-8, 18, 14);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.width = 1024;
  keyLight.shadow.mapSize.height = 1024;
  keyLight.shadow.camera.near = 1;
  keyLight.shadow.camera.far = 50;
  const d = 15;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  scene.add(keyLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.65);
  fillLight.position.set(12, 10, -10);
  scene.add(fillLight);

  // Single Oven Chamber Heat PointLight (ONLY ONE OVEN at +X)
  const ovenHeatLight = new THREE.PointLight(0xff4500, 3.0, 15);
  ovenHeatLight.position.set(6.8, 3.6, -1.2);
  scene.add(ovenHeatLight);

  // Factory Floor & Back Wall
  const concreteTex = createConcreteTexture();
  const floorMesh = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 70),
    new THREE.MeshStandardMaterial({
      map: concreteTex,
      roughness: 0.85,
      metalness: 0.1,
    })
  );
  floorMesh.rotation.x = -Math.PI / 2;
  floorMesh.receiveShadow = true;
  scene.add(floorMesh);

  const factoryGroup = new THREE.Group();
  scene.add(factoryGroup);

  const backWall = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 18),
    new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9 })
  );
  backWall.position.set(0, 9, -12.5);
  factoryGroup.add(backWall);

  const skylightMat = new THREE.MeshBasicMaterial({ color: 0x64748b });
  for (let wx = -18; wx <= 18; wx += 7) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 4.2), skylightMat);
    win.position.set(wx, 9.2, -12.42);
    factoryGroup.add(win);
  }

  // Materials
  const bumpTex = createBrushedAluminumTexture();

  const aluminumMoldMat = new THREE.MeshStandardMaterial({
    color: 0xcbd5e1,
    metalness: 0.82,
    roughness: 0.3,
    bumpMap: bumpTex,
    bumpScale: 0.01,
    side: THREE.DoubleSide,
  });

  const ovenMoldMat = new THREE.MeshStandardMaterial({
    color: 0xd97706,
    metalness: 0.78,
    roughness: 0.32,
    bumpMap: bumpTex,
    bumpScale: 0.01,
    emissive: new THREE.Color(0xff4500),
    emissiveIntensity: 0.45,
    side: THREE.DoubleSide,
  });

  const safetyOrangeMat = new THREE.MeshStandardMaterial({
    color: 0xea8c12,
    metalness: 0.35,
    roughness: 0.42,
  });

  const darkSteelMat = new THREE.MeshStandardMaterial({
    color: 0x1e293b,
    metalness: 0.75,
    roughness: 0.35,
  });

  const flangeSteelMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.85,
    roughness: 0.25,
    side: THREE.DoubleSide,
  });

  const chromeShaftMat = new THREE.MeshStandardMaterial({
    color: 0xf1f5f9,
    metalness: 0.92,
    roughness: 0.14,
  });

  const boltMat = new THREE.MeshStandardMaterial({
    color: 0xfacc15,
    metalness: 0.82,
    roughness: 0.25,
  });

  const hdpeTankMat = new THREE.MeshPhysicalMaterial({
    color: 0x0284c7,
    metalness: 0.05,
    roughness: 0.22,
    transparent: true,
    opacity: 0.92,
    side: THREE.DoubleSide,
  });

  // Reusable Ribbed Water Tank Mold Factory
  const allMoldInstances: MoldInstance[] = [];

  function createCylindricalWaterTankMold(scale = 1.0, isOvenMold = false): MoldInstance {
    const moldGroup = new THREE.Group();
    moldGroup.scale.setScalar(scale);

    const lowerHalf = new THREE.Group();
    const upperHalf = new THREE.Group();
    const innerLiner = new THREE.Group();

    moldGroup.add(lowerHalf, upperHalf, innerLiner);

    const radius = 0.92;
    const heightVal = 2.45;
    const partingY = 0.0;
    const shellMat = isOvenMold ? ovenMoldMat : aluminumMoldMat;

    const getTankProfile = (yStart: number, yEnd: number, rOffset: number, steps = 48) => {
      const pts: THREE.Vector2[] = [];
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const y = yStart + (yEnd - yStart) * t;
        let r = radius + rOffset;

        if (y < -heightVal / 2 + 0.15) {
          const lt = Math.max(0, (y - -heightVal / 2) / 0.15);
          r -= (1 - Math.sin(lt * Math.PI * 0.5)) * 0.08;
        } else if (y > heightVal / 2 - 0.35) {
          const lt = Math.min(1, (y - (heightVal / 2 - 0.35)) / 0.35);
          const neckR = 0.38 + rOffset;
          r = neckR + (r - neckR) * Math.pow(Math.cos(lt * Math.PI * 0.5), 0.75);
        } else {
          const ribYs = [-0.75, -0.35, 0.35, 0.72];
          for (const ry of ribYs) {
            const dist = Math.abs(y - ry);
            if (dist < 0.09) {
              const wave = Math.cos((dist / 0.09) * Math.PI * 0.5);
              r += Math.pow(wave, 1.5) * 0.055;
            }
          }
        }
        pts.push(new THREE.Vector2(Math.max(0.01, r), y));
      }
      return pts;
    };

    // Inner 3-Layer Blue LLDPE/HDPE Water Tank
    const innerPts = [
      new THREE.Vector2(0.01, -heightVal / 2 + 0.05),
      ...getTankProfile(-heightVal / 2 + 0.05, heightVal / 2, -0.025, 48),
      new THREE.Vector2(0.36, heightVal / 2 + 0.16),
      new THREE.Vector2(0.33, heightVal / 2 + 0.16),
    ];
    const linerMesh = new THREE.Mesh(new THREE.LatheGeometry(innerPts, 32), hdpeTankMat);
    innerLiner.add(linerMesh);

    // Lower Half Shell
    const lowerPts = [
      new THREE.Vector2(0.01, -heightVal / 2),
      new THREE.Vector2(radius + 0.05, -heightVal / 2),
      ...getTankProfile(-heightVal / 2, partingY, 0.04, 28),
    ];
    const lowerMesh = new THREE.Mesh(new THREE.LatheGeometry(lowerPts, 32), shellMat);
    lowerMesh.castShadow = true;
    lowerMesh.receiveShadow = true;
    lowerHalf.add(lowerMesh);

    const flangeGeo = new THREE.CylinderGeometry(radius + 0.19, radius + 0.19, 0.032, 32);
    const lowerFlange = new THREE.Mesh(flangeGeo, flangeSteelMat);
    lowerFlange.position.y = partingY - 0.018;
    lowerHalf.add(lowerFlange);

    for (let b = 0; b < 4; b++) {
      const ang = (b * Math.PI) / 2 + Math.PI / 4;
      const bracket = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.08, 0.12), darkSteelMat);
      bracket.rotation.y = ang;
      bracket.position.y = -heightVal / 2 - 0.04;
      lowerHalf.add(bracket);
    }

    // Upper Half Shell
    const upperPts = [
      ...getTankProfile(partingY, heightVal / 2, 0.04, 28),
      new THREE.Vector2(0.42, heightVal / 2 + 0.18),
      new THREE.Vector2(0.48, heightVal / 2 + 0.18),
      new THREE.Vector2(0.48, heightVal / 2 + 0.22),
      new THREE.Vector2(0.35, heightVal / 2 + 0.22),
    ];
    const upperMesh = new THREE.Mesh(new THREE.LatheGeometry(upperPts, 32), shellMat);
    upperMesh.castShadow = true;
    upperMesh.receiveShadow = true;
    upperHalf.add(upperMesh);

    const upperFlange = new THREE.Mesh(flangeGeo, flangeSteelMat);
    upperFlange.position.y = partingY + 0.018;
    upperHalf.add(upperFlange);

    const boltGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.11, 6);
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2;
      const bolt = new THREE.Mesh(boltGeo, boltMat);
      bolt.position.set(
        Math.cos(a) * (radius + 0.13),
        partingY + 0.02,
        Math.sin(a) * (radius + 0.13)
      );
      upperHalf.add(bolt);
    }

    const lidPlate = new THREE.Mesh(
      new THREE.CylinderGeometry(0.47, 0.47, 0.03, 24),
      flangeSteelMat
    );
    lidPlate.position.y = heightVal / 2 + 0.22;
    upperHalf.add(lidPlate);

    const clampBar = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.06, 0.08), darkSteelMat);
    clampBar.position.y = heightVal / 2 + 0.26;
    upperHalf.add(clampBar);

    const ventPipe = new THREE.Mesh(
      new THREE.CylinderGeometry(0.03, 0.03, 0.32, 12),
      chromeShaftMat
    );
    ventPipe.position.y = heightVal / 2 + 0.36;
    upperHalf.add(ventPipe);

    const instance: MoldInstance = {
      root: moldGroup,
      lowerHalf,
      upperHalf,
      innerLiner,
      isOvenMold,
    };
    allMoldInstances.push(instance);
    return instance;
  }

  // Central Yellow-Orange Turret Pedestal & 4-Arm Indexing Carousel (4 x 90 deg)
  const machineAssembly = new THREE.Group();
  scene.add(machineAssembly);

  const turretCenter = new THREE.Vector3(-1.0, 0, -1.2);
  const turretPedestal = new THREE.Group();
  turretPedestal.position.copy(turretCenter);
  machineAssembly.add(turretPedestal);

  const floorRing = new THREE.Mesh(
    new THREE.CylinderGeometry(2.75, 2.85, 0.22, 48),
    darkSteelMat
  );
  floorRing.position.y = 0.11;
  floorRing.receiveShadow = true;
  turretPedestal.add(floorRing);

  const turretBody = new THREE.Mesh(
    new THREE.CylinderGeometry(2.45, 2.52, 3.85, 48),
    safetyOrangeMat
  );
  turretBody.position.y = 2.12;
  turretBody.castShadow = true;
  turretBody.receiveShadow = true;
  turretPedestal.add(turretBody);

  for (let i = 0; i < 8; i++) {
    const ang = (i / 8) * Math.PI * 2 + 0.25;
    const rib = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.85, 0.26), darkSteelMat);
    rib.position.set(Math.cos(ang) * 2.48, 2.12, Math.sin(ang) * 2.48);
    rib.rotation.y = -ang;
    rib.castShadow = true;
    turretPedestal.add(rib);
  }

  const hatchDoor = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 1.45, 0.08),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.4, roughness: 0.5 })
  );
  hatchDoor.position.set(0.35, 1.35, 2.46);
  hatchDoor.rotation.y = 0.14;
  turretPedestal.add(hatchDoor);

  const turretCap = new THREE.Mesh(
    new THREE.CylinderGeometry(2.58, 2.58, 0.35, 48),
    darkSteelMat
  );
  turretCap.position.y = 4.18;
  turretPedestal.add(turretCap);

  // Rotating 4-Arm Carousel Head
  const turretCarousel = new THREE.Group();
  turretCarousel.position.set(turretCenter.x, 4.35, turretCenter.z);
  machineAssembly.add(turretCarousel);

  const carouselHub = new THREE.Mesh(
    new THREE.CylinderGeometry(1.5, 1.7, 0.85, 32),
    safetyOrangeMat
  );
  carouselHub.position.y = 0.25;
  carouselHub.castShadow = true;
  turretCarousel.add(carouselHub);

  // ARM 1 (0 deg Front): 4-Mold Bi-Axial Pinwheel Cluster
  const frontArmGroup = new THREE.Group();
  frontArmGroup.rotation.y = 0.0;
  turretCarousel.add(frontArmGroup);

  const frontArmBeam = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.62, 4.5), darkSteelMat);
  frontArmBeam.position.set(0, 0.15, 2.2);
  frontArmBeam.castShadow = true;
  frontArmGroup.add(frontArmBeam);

  const frontMajorShaft = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.24, 1.1, 20),
    chromeShaftMat
  );
  frontMajorShaft.rotation.x = Math.PI / 2;
  frontMajorShaft.position.set(0, 0.15, 4.55);
  frontArmGroup.add(frontMajorShaft);

  const clusterMajorSpinGroup = new THREE.Group();
  clusterMajorSpinGroup.position.set(0, -0.35, 5.05);
  clusterMajorSpinGroup.rotation.z = -0.34;
  frontArmGroup.add(clusterMajorSpinGroup);

  const clusterCenterCube = new THREE.Mesh(
    new THREE.BoxGeometry(0.95, 0.95, 0.95),
    safetyOrangeMat
  );
  clusterCenterCube.castShadow = true;
  clusterMajorSpinGroup.add(clusterCenterCube);

  const clusterGearCap = new THREE.Mesh(
    new THREE.CylinderGeometry(0.36, 0.36, 1.05, 20),
    darkSteelMat
  );
  clusterGearCap.rotation.x = Math.PI / 2;
  clusterMajorSpinGroup.add(clusterGearCap);

  const clusterMinorSpinGroups: THREE.Group[] = [];
  for (let i = 0; i < 4; i++) {
    const spokeHolder = new THREE.Group();
    spokeHolder.rotation.z = (i * Math.PI) / 2;
    clusterMajorSpinGroup.add(spokeHolder);

    const spokeTube = new THREE.Mesh(
      new THREE.CylinderGeometry(0.16, 0.2, 0.95, 16),
      darkSteelMat
    );
    spokeTube.position.set(0, 0.75, 0);
    spokeTube.castShadow = true;
    spokeHolder.add(spokeTube);

    const minorFlange = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.12, 20),
      safetyOrangeMat
    );
    minorFlange.position.set(0, 1.18, 0);
    spokeHolder.add(minorFlange);

    const minorSpinGroup = new THREE.Group();
    minorSpinGroup.position.set(0, 2.05, 0);
    spokeHolder.add(minorSpinGroup);
    clusterMinorSpinGroups.push(minorSpinGroup);

    minorSpinGroup.add(createCylindricalWaterTankMold(0.76, false).root);
  }

  // Helper for Dual-Fork Arms (Arm 2 Left Cooling, Arm 3 Right Oven, Arm 4 Back Secondary Cooling)
  function buildDualForkArm(
    yRotation: number,
    armLength: number,
    isOven: boolean
  ): { majorGroup: THREE.Group; minorGroups: THREE.Group[] } {
    const armGroup = new THREE.Group();
    armGroup.rotation.y = yRotation;
    turretCarousel.add(armGroup);

    const cantilever = new THREE.Mesh(
      new THREE.BoxGeometry(0.58, 0.58, armLength),
      darkSteelMat
    );
    cantilever.position.set(0, 0.15, armLength / 2);
    cantilever.castShadow = true;
    armGroup.add(cantilever);

    const majorGroup = new THREE.Group();
    majorGroup.position.set(0, -0.35, armLength + 0.15);
    armGroup.add(majorGroup);

    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.72, 0.72), safetyOrangeMat);
    majorGroup.add(hub);

    const minorGroups: THREE.Group[] = [];
    [-1, 1].forEach((dir) => {
      const strut = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.82, 16),
        darkSteelMat
      );
      strut.position.set(0, dir * 0.6, 0);
      majorGroup.add(strut);

      const minorGrp = new THREE.Group();
      minorGrp.position.set(0, dir * 1.58, 0);
      if (dir === -1) minorGrp.rotation.z = Math.PI;
      majorGroup.add(minorGrp);
      minorGroups.push(minorGrp);

      minorGrp.add(createCylindricalWaterTankMold(0.66, isOven).root);
    });

    return { majorGroup, minorGroups };
  }

  // ARM 2 (-90 deg Left): Forced-Air Primary Cooling Arm
  const leftCoolingArm = buildDualForkArm(-Math.PI / 2, 5.0, false);

  // ARM 3 (+90 deg Right): Oven Heating Arm inside the SINGLE 285°C Oven
  const rightOvenArm = buildDualForkArm(Math.PI / 2, 7.6, true);

  // ARM 4 (180 deg Back): Secondary Cooling / Pre-Load Staging Arm
  const backCoolingArm = buildDualForkArm(Math.PI, 5.2, false);

  // ------------------------------------------------------------------
  // SINGLE REFRACTORY OVEN CHAMBER (Right +X) + ONE INDUSTRIAL BURNER
  // ------------------------------------------------------------------
  const ovenHousingGroup = new THREE.Group();
  ovenHousingGroup.position.set(7.2, 0, -1.2);
  scene.add(ovenHousingGroup);

  const ovenBackWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 7.2, 0.35), safetyOrangeMat);
  ovenBackWall.position.set(0.4, 3.6, -2.6);
  ovenBackWall.castShadow = true;
  ovenBackWall.receiveShadow = true;
  ovenHousingGroup.add(ovenBackWall);

  const ovenRightWall = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.2, 5.5), safetyOrangeMat);
  ovenRightWall.position.set(2.9, 3.6, 0);
  ovenRightWall.castShadow = true;
  ovenHousingGroup.add(ovenRightWall);

  const ovenRoof = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.4, 5.5), safetyOrangeMat);
  ovenRoof.position.set(0.4, 7.2, 0);
  ovenRoof.castShadow = true;
  ovenHousingGroup.add(ovenRoof);

  const ovenFloor = new THREE.Mesh(new THREE.BoxGeometry(5.4, 0.25, 5.5), darkSteelMat);
  ovenFloor.position.set(0.4, 0.125, 0);
  ovenHousingGroup.add(ovenFloor);

  const ovenDoorFront = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.2, 1.8), safetyOrangeMat);
  ovenDoorFront.position.set(-2.1, 3.6, 1.85);
  ovenHousingGroup.add(ovenDoorFront);

  const ovenDoorBack = new THREE.Mesh(new THREE.BoxGeometry(0.35, 7.2, 1.8), safetyOrangeMat);
  ovenDoorBack.position.set(-2.1, 3.6, -1.85);
  ovenHousingGroup.add(ovenDoorBack);

  [-1.8, -0.3, 1.2, 2.7].forEach((bx) => {
    const beam = new THREE.Mesh(new THREE.BoxGeometry(0.18, 7.35, 0.22), darkSteelMat);
    beam.position.set(bx, 3.65, 2.72);
    ovenHousingGroup.add(beam);
  });

  const ovenCutawayGlass = new THREE.Mesh(
    new THREE.PlaneGeometry(4.7, 6.7),
    new THREE.MeshPhysicalMaterial({
      color: 0xff8c00,
      emissive: 0xff4500,
      emissiveIntensity: 0.25,
      transparent: true,
      opacity: 0.2,
      roughness: 0.15,
      side: THREE.DoubleSide,
    })
  );
  ovenCutawayGlass.position.set(0.45, 3.65, 2.68);
  ovenHousingGroup.add(ovenCutawayGlass);

  // SINGLE EXTERNAL GAS BURNER ASSEMBLY (mounted on right outer wall of the ONE oven)
  const singleBurnerGroup = new THREE.Group();
  singleBurnerGroup.position.set(3.55, 2.8, 0);
  ovenHousingGroup.add(singleBurnerGroup);

  const burnerBlower = new THREE.Mesh(
    new THREE.CylinderGeometry(0.65, 0.65, 0.9, 24),
    darkSteelMat
  );
  burnerBlower.rotation.z = Math.PI / 2;
  burnerBlower.position.set(0.55, 0.35, 0);
  singleBurnerGroup.add(burnerBlower);

  const burnerNozzle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.32, 0.42, 0.95, 20),
    flangeSteelMat
  );
  burnerNozzle.rotation.z = Math.PI / 2;
  burnerNozzle.position.set(-0.2, 0.35, 0);
  singleBurnerGroup.add(burnerNozzle);

  const burnerGasPipe = new THREE.Mesh(
    new THREE.CylinderGeometry(0.08, 0.08, 2.8, 12),
    boltMat
  );
  burnerGasPipe.position.set(0.8, -1.2, 0.35);
  singleBurnerGroup.add(burnerGasPipe);

  // Single Glowing Flame Cone inside Oven from the ONE Burner
  const burnerFlameMat = new THREE.MeshBasicMaterial({
    color: 0xff6b00,
    transparent: true,
    opacity: 0.85,
  });
  const burnerFlame = new THREE.Mesh(new THREE.ConeGeometry(0.42, 1.5, 20), burnerFlameMat);
  burnerFlame.rotation.z = Math.PI / 2;
  burnerFlame.position.set(-1.15, 0.35, 0);
  singleBurnerGroup.add(burnerFlame);

  const burnerGlowWall = new THREE.Mesh(
    new THREE.BoxGeometry(3.4, 4.6, 0.12),
    new THREE.MeshBasicMaterial({ color: 0xff5500, transparent: true, opacity: 0.38 })
  );
  burnerGlowWall.position.set(0.4, 3.6, -2.35);
  ovenHousingGroup.add(burnerGlowWall);

  // Oven Heat Convection Particles
  const ovenParticleCount = 220;
  const ovenPartGeo = new THREE.BufferGeometry();
  const ovenPartPos = new Float32Array(ovenParticleCount * 3);
  for (let i = 0; i < ovenParticleCount; i++) {
    ovenPartPos[i * 3] = 5.2 + Math.random() * 4.2;
    ovenPartPos[i * 3 + 1] = 0.6 + Math.random() * 6.0;
    ovenPartPos[i * 3 + 2] = -3.2 + Math.random() * 4.0;
  }
  ovenPartGeo.setAttribute('position', new THREE.BufferAttribute(ovenPartPos, 3));
  const ovenParticles = new THREE.Points(
    ovenPartGeo,
    new THREE.PointsMaterial({
      color: 0xff6b00,
      size: 0.12,
      transparent: true,
      opacity: 0.78,
    })
  );
  scene.add(ovenParticles);

  // 3D Engineering Callout Anchors (Fixed Turret + Arms 1–4)
  const annotations: Array<{
    spec: AnnotationSpec;
    anchorObj: THREE.Object3D;
    localPos: THREE.Vector3;
  }> = [
    {
      spec: {
        id: 'turret-base',
        code: 'TRT-01',
        title: 'Fixed 4-Arm Turret Pedestal',
        desc: 'Stationary heavy-duty turret pedestal supporting 4 fixed-position arms; only Arms 1–4 spin their mould assemblies on bi-axial drives.',
        material: 'IS-2062 Heavy Steel',
        dim: 'Fixed 4-Arm Hub',
      },
      anchorObj: turretPedestal,
      localPos: new THREE.Vector3(0.0, 3.2, 2.55),
    },
    {
      spec: {
        id: 'arm-1',
        code: 'ARM-1',
        title: 'Arm 1 · 4-Mold Bi-Axial Cluster',
        desc: 'Fixed front station arm rotating 4 radial water tank molds simultaneously on perpendicular Major & Minor axes.',
        material: 'Hardened Alloy Gears',
        dim: '4:1 Axis Ratio',
      },
      anchorObj: clusterMajorSpinGroup,
      localPos: new THREE.Vector3(0.0, 0.0, 0.55),
    },
    {
      spec: {
        id: 'arm-2',
        code: 'ARM-2',
        title: 'Arm 2 · Left Cooling Arm',
        desc: 'Fixed left dual-fork arm performing forced-air cooling while continuing bi-axial rotation to prevent tank warping.',
        material: 'Tubular Steel Arm',
        dim: '2 × Cooling Molds',
      },
      anchorObj: leftCoolingArm.majorGroup,
      localPos: new THREE.Vector3(0.0, 1.8, 0.5),
    },
    {
      spec: {
        id: 'arm-3',
        code: 'ARM-3',
        title: 'Arm 3 · Single Oven (1 Burner)',
        desc: 'Fixed right arm inside the single 285°C refractory oven powered by one high-efficiency gas burner.',
        material: 'Rockwool + 1× Burner',
        dim: '285°C Max Temp',
      },
      anchorObj: ovenHousingGroup,
      localPos: new THREE.Vector3(3.6, 3.6, 0.3),
    },
    {
      spec: {
        id: 'arm-4',
        code: 'ARM-4',
        title: 'Arm 4 · Rear Cooling Arm',
        desc: 'Fixed rear dual-fork arm rotating continuously in open-bay forced-air cooling to lock dimensional accuracy.',
        material: 'Tubular Steel Arm',
        dim: '2 × Cooling Molds',
      },
      anchorObj: backCoolingArm.majorGroup,
      localPos: new THREE.Vector3(0.0, 1.8, 0.5),
    },
  ];

  // Runtime State (Central turret stays fixed; only Arms 1–4 rotate on Major & Minor axes)
  const state = {
    currentStage: 2 as StageNumber,
    stageTimer: 0,
    autoCycle: true,
    autoRotate: false,
    xrayMode: false,
    manualExplodeOverride: false,
    explodeTarget: 0,
    explodeCurrent: 0,
    majorRPM: 8,
    minorRPM: 2,
    wallThicknessMM: 6.5,
    cameraLerpActive: false,
    targetCamPos: new THREE.Vector3(),
    targetLookAt: new THREE.Vector3(),
  };

  controls.addEventListener('start', () => {
    if (state.autoRotate) {
      state.autoRotate = false;
      controls.autoRotate = false;
      callbacks.onAutoRotateChange(false);
    }
  });

  // ResizeObserver for responsive container sizing
  const resizeObserver = new ResizeObserver(() => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resizeObserver.observe(container);

  const tempVec = new THREE.Vector3();
  const clock = new THREE.Clock();
  let rafId = 0;
  let lastUiEmit = 0;

  const animate = (now: number) => {
    rafId = requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const stageInfo = ROTO_STAGES[state.currentStage];

    if (state.autoCycle) {
      state.stageTimer += dt;
      if (state.stageTimer >= stageInfo.duration) {
        const nextStage = (state.currentStage >= 4 ? 1 : state.currentStage + 1) as StageNumber;
        state.currentStage = nextStage;
        state.stageTimer = 0;
        state.manualExplodeOverride = false;
        callbacks.onStageChange(nextStage);
      }
    }

    const progress = Math.min(1, state.stageTimer / stageInfo.duration);

    // Turret remains fixed at 0°; only Arms 1–4 rotate on Major & Minor axes
    turretCarousel.rotation.y = 0;

    let activeMajorRPM = state.majorRPM;
    let activeMinorRPM = state.minorRPM;
    let targetStageExplode = 0;

    if (state.currentStage === 1) {
      activeMajorRPM = 0;
      activeMinorRPM = 0;
      targetStageExplode = 0.42;
      state.wallThicknessMM = 0.0;
    } else if (state.currentStage === 2) {
      targetStageExplode = 0.0;
      state.wallThicknessMM = +(progress * 6.5).toFixed(1);
    } else if (state.currentStage === 3) {
      activeMajorRPM = state.majorRPM * 0.75;
      activeMinorRPM = state.minorRPM * 0.75;
      targetStageExplode = 0.0;
      state.wallThicknessMM = 6.5;
    } else {
      activeMajorRPM = 0;
      activeMinorRPM = 0;
      targetStageExplode = 0.85;
      state.wallThicknessMM = 6.5;
    }

    const majorRadSec = (activeMajorRPM * 2 * Math.PI) / 60;
    const minorRadSec = (activeMinorRPM * 2 * Math.PI) / 60;
    const timeScale = 2.6;

    if (activeMajorRPM > 0.05) {
      clusterMajorSpinGroup.rotation.z += majorRadSec * dt * timeScale;
      leftCoolingArm.majorGroup.rotation.z -= majorRadSec * dt * timeScale * 0.85;
      backCoolingArm.majorGroup.rotation.z += majorRadSec * dt * timeScale * 0.75;
    }
    if (activeMinorRPM > 0.05) {
      clusterMinorSpinGroups.forEach((g) => {
        g.rotation.y += minorRadSec * dt * timeScale;
      });
      leftCoolingArm.minorGroups.forEach((g) => {
        g.rotation.y += minorRadSec * dt * timeScale;
      });
      backCoolingArm.minorGroups.forEach((g) => {
        g.rotation.y += minorRadSec * dt * timeScale;
      });
    }

    // Arm inside the single heated oven always tumbles continuously
    const ovenMajorRad = (Math.max(4, state.majorRPM) * 2 * Math.PI) / 60;
    const ovenMinorRad = (Math.max(1.5, state.minorRPM) * 2 * Math.PI) / 60;
    rightOvenArm.majorGroup.rotation.z += ovenMajorRad * dt * timeScale;
    rightOvenArm.minorGroups.forEach((g) => {
      g.rotation.y += ovenMinorRad * dt * timeScale;
    });

    // Pulse single oven burner flame subtly
    const pulse = 1 + Math.sin(now * 0.014) * 0.1;
    burnerFlame.scale.set(pulse, 1 + Math.cos(now * 0.018) * 0.08, pulse);
    ovenHeatLight.intensity = 2.8 + Math.sin(now * 0.012) * 0.35;

    if (!state.manualExplodeOverride) {
      state.explodeTarget = targetStageExplode;
    }
    state.explodeCurrent += (state.explodeTarget - state.explodeCurrent) * 0.08;

    allMoldInstances.forEach((m) => {
      if (!m.isOvenMold) {
        m.upperHalf.position.y = state.explodeCurrent * 0.95;
        m.innerLiner.position.y = state.explodeCurrent * 0.32;
      }
    });

    // Convection particles inside the single oven
    const oPos = ovenPartGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < ovenParticleCount; i++) {
      let y = oPos.getY(i) + 0.035;
      if (y > 6.8) y = 0.5;
      oPos.setY(i, y);
    }
    oPos.needsUpdate = true;

    if (state.cameraLerpActive) {
      camera.position.lerp(state.targetCamPos, 0.08);
      controls.target.lerp(state.targetLookAt, 0.08);
      if (
        camera.position.distanceTo(state.targetCamPos) < 0.03 &&
        controls.target.distanceTo(state.targetLookAt) < 0.03
      ) {
        state.cameraLerpActive = false;
      }
    }

    controls.update();
    renderer.render(scene, camera);

    // Throttle React HUD state updates to ~15fps for zero main-thread stutter
    if (now - lastUiEmit > 65) {
      lastUiEmit = now;
      const cw = container.clientWidth;
      const ch = container.clientHeight;

      const pins: ProjectedPin[] = annotations.map(({ spec, anchorObj, localPos }) => {
        tempVec.copy(localPos);
        anchorObj.localToWorld(tempVec);
        tempVec.project(camera);
        const visible = tempVec.z <= 1;
        return {
          data: spec,
          x: tempVec.x * (cw / 2) + cw / 2,
          y: -tempVec.y * (ch / 2) + ch / 2,
          visible,
        };
      });

      callbacks.onPinsUpdate(pins);
      callbacks.onTelemetry({
        wallThicknessMM: state.wallThicknessMM,
        activeMajorRPM,
        activeMinorRPM,
        stageProgressPct: Math.round(progress * 100),
        explodePct: Math.round(state.explodeTarget * 100),
      });
    }
  };

  rafId = requestAnimationFrame(animate);

  return {
    setStage(stage: StageNumber, resetTimer = true) {
      state.currentStage = stage;
      if (resetTimer) state.stageTimer = 0;
      state.manualExplodeOverride = false;
      callbacks.onStageChange(stage);
    },
    setAutoCycle(enabled: boolean) {
      state.autoCycle = enabled;
    },
    setAutoRotate(enabled: boolean) {
      state.autoRotate = enabled;
      controls.autoRotate = enabled;
      callbacks.onAutoRotateChange(enabled);
    },
    setXrayMode(enabled: boolean) {
      state.xrayMode = enabled;
      aluminumMoldMat.transparent = enabled;
      aluminumMoldMat.opacity = enabled ? 0.24 : 1.0;
      aluminumMoldMat.wireframe = enabled;
      ovenMoldMat.transparent = enabled;
      ovenMoldMat.opacity = enabled ? 0.32 : 1.0;
      ovenMoldMat.wireframe = enabled;
      aluminumMoldMat.needsUpdate = true;
      ovenMoldMat.needsUpdate = true;
    },
    setShowLiner(visible: boolean) {
      allMoldInstances.forEach((m) => {
        m.innerLiner.visible = visible;
      });
    },
    setMajorRPM(rpm: number) {
      state.majorRPM = rpm;
    },
    setMinorRPM(rpm: number) {
      state.minorRPM = rpm;
    },
    setManualExplode(pct: number) {
      state.manualExplodeOverride = true;
      state.explodeTarget = pct / 100;
    },
    moveCameraPreset(preset: CameraViewPreset) {
      state.autoRotate = false;
      controls.autoRotate = false;
      callbacks.onAutoRotateChange(false);

      if (preset === 'overview') {
        state.targetCamPos.set(-1.5, 6.4, 18.2);
        state.targetLookAt.set(0.4, 3.3, 0.2);
      } else if (preset === 'arm1') {
        state.targetCamPos.set(1.0, 4.8, 11.2);
        state.targetLookAt.set(-1.0, 3.8, 3.8);
      } else if (preset === 'arm2') {
        state.targetCamPos.set(-10.5, 5.2, 6.6);
        state.targetLookAt.set(-6.0, 3.8, -1.2);
      } else if (preset === 'arm3') {
        state.targetCamPos.set(8.6, 4.6, 8.8);
        state.targetLookAt.set(7.2, 3.6, -1.2);
      } else if (preset === 'arm4') {
        state.targetCamPos.set(-5.8, 5.4, -11.4);
        state.targetLookAt.set(-1.0, 3.8, -6.2);
      } else if (preset === 'cavity') {
        this.setStage(4, true);
        this.setXrayMode(true);
        state.targetCamPos.set(0.5, 6.4, 9.2);
        state.targetLookAt.set(-1.0, 4.6, 3.8);
      }
      state.cameraLerpActive = true;
    },
    dispose() {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
      concreteTex.dispose();
      bumpTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
