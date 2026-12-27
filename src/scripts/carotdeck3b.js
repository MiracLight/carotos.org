/* CarotDeck 3B görüntüleyici. Sahne görünür olunca yüklenir (bkz. DeckSayfa.astro).
   Model: public/3b/carotdeck.glb (STEP montajından; her parça ayrı düğüm, birim 100 mm). */
import {
  CanvasTexture, Color, EdgesGeometry, Group, LineBasicMaterial, LineSegments, Mesh, MeshBasicMaterial, NeutralToneMapping, PerspectiveCamera,
  PlaneGeometry, PMREMGenerator, Raycaster, Scene, DirectionalLight, Vector2, Vector3, WebGLRenderer,
} from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

/* Parçalara ayrılınca her parçanın kayması (x sağ, y yukarı, z ön) */
const AYRIK = {
  kapak: [0, 1.6, 0], fan: [0, 1.12, 0], kanal: [0.25, 0.92, -0.25], fankati: [0, 0.72, 0],
  wifi: [-0.35, 1.12, 0], bt: [-0.35, 1.12, 0], rtfis: [-0.35, 1.12, 0], usb2: [-0.35, 0.86, 0], usbkati: [-0.35, 0.56, 0],
  kart: [0.3, 0.45, -0.3], pil: [0, 0.5, 0], ssd: [0.2, 0.36, 0.15], kilit: [0, 0.38, 0.1], usb3: [-0.75, 0, 0],
  sigorta: [-0.1, 0.42, 0], xt60: [0, 0.42, 0], dc1: [-0.15, 0.42, -0.15], dc2: [-0.15, 0.42, -0.15], rt: [0, 0.42, -0.15],
  anten: [-0.4, 0.2, 0], jak: [-0.45, 0, 0], tus: [0.4, 0, 0], maske: [0.3, 0.25, -0.6], buton: [0, 0, 0.55],
  oncumba: [0, 0, 0.45], anahtar: [0, 0.45, 0.45], arkacumba: [0, 0, -0.45], gosterge: [0, 0.3, -0.45],
};
/* kip: 0 kapalı, 1 kapak yanda, 2 parçalara ayrılmış */
const UZAK = [4.35, 5.3, 6.5];
const HEDEF = [[0, 0.2, 0], [-0.62, 0.2, 0], [0, 0.78, 0]];
const yumusak = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

export async function baslat(kok, { gruplar, modelYolu, secildi, kipDegisti }) {
  const cizici = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  cizici.setPixelRatio(Math.min(devicePixelRatio, 2));
  cizici.toneMapping = NeutralToneMapping;
  cizici.toneMappingExposure = 1;
  const tuval = cizici.domElement;

  const sahne = new Scene();
  const pmrem = new PMREMGenerator(cizici);
  sahne.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  sahne.environmentIntensity = 0.5;
  const isik = new DirectionalLight(0xffffff, 1.7);
  isik.position.set(3, 5, 2.5);
  sahne.add(isik);

  const kamera = new PerspectiveCamera(34, 1, 0.1, 40);
  kamera.position.set(2.6, 1.75, 1.75).setLength(UZAK[0]);

  const model = new Group();
  sahne.add(model);
  const gltf = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(modelYolu);
  const grupAdi = {};
  for (const [g, parcalar] of Object.entries(gruplar)) for (const p of parcalar) grupAdi[p] = g;
  const parcalar = {};
  const kenarlar = [];
  const kenar = new LineBasicMaterial({ color: "#0b2e52", transparent: true, opacity: 0.3 });
  for (const dugum of [...gltf.scene.children]) {
    dugum.traverse((o) => {
      if (!o.isMesh) return;
      o.material = o.material.clone();
      o.userData.parca = dugum.name;
      // İnce kenar çizgisi: yarıklar, vidalar ve kaplumbağa açık renkte de seçilsin
      const cizgi = new LineSegments(new EdgesGeometry(o.geometry, 28), kenar.clone());
      cizgi.raycast = () => {};
      kenarlar.push([o, cizgi]);
    });
    dugum.userData.yer = dugum.position.clone();
    parcalar[dugum.name] = dugum;
    model.add(dugum);
  }
  for (const [o, cizgi] of kenarlar) o.add(cizgi);

  /* Zeminde yumuşak gölge */
  const g = document.createElement("canvas");
  g.width = g.height = 128;
  const c = g.getContext("2d");
  const r = c.createRadialGradient(64, 64, 8, 64, 64, 64);
  r.addColorStop(0, "rgba(11,46,82,.42)");
  r.addColorStop(0.55, "rgba(11,46,82,.2)");
  r.addColorStop(1, "rgba(11,46,82,0)");
  c.fillStyle = r;
  c.fillRect(0, 0, 128, 128);
  const golge = new Mesh(new PlaneGeometry(2.7, 3.9), new MeshBasicMaterial({ map: new CanvasTexture(g), transparent: true, depthWrite: false }));
  golge.rotation.x = -Math.PI / 2;
  golge.position.y = -0.03;
  sahne.add(golge);

  const kontrol = new OrbitControls(kamera, tuval);
  kontrol.enableDamping = true;
  kontrol.dampingFactor = 0.08;
  kontrol.enablePan = false;
  kontrol.enableZoom = false; // tekerlek sayfayı kaydırır; yakınlaştırma düğmelerle
  // Dokunmatikte dikey hareket sayfayı kaydırır; model o sırada yatıklaşmasın
  const dokunmatik = matchMedia("(pointer: coarse)").matches;
  kontrol.minPolarAngle = dokunmatik ? 0.85 : 0.12;
  kontrol.maxPolarAngle = dokunmatik ? 1.15 : 1.56;
  kontrol.rotateSpeed = 0.85;
  kontrol.target.fromArray(HEDEF[0]);
  tuval.style.touchAction = "pan-y"; // telefonda dikey kaydırma sayfada kalır
  const azHareket = matchMedia("(prefers-reduced-motion: reduce)").matches;
  kontrol.autoRotate = !azHareket;
  kontrol.autoRotateSpeed = 1.1;

  let secili = null, yakin = 1, oran = 1, gorunur = true, istek = 0, son = 0;
  let gecis = null;
  const durum = { ac: 0, ayrik: 0, uzak: UZAK[0], hedef: new Vector3().fromArray(HEDEF[0]) };
  const gecici = new Vector3();

  function yerlestir() {
    for (const [ad, d] of Object.entries(parcalar)) {
      const a = AYRIK[ad] ?? [0, 0, 0];
      d.position.copy(d.userData.yer).addScaledVector(gecici.fromArray(a), durum.ayrik);
      if (ad === "kapak") {
        // önce yukarı, sonra yana
        const t = durum.ac;
        d.position.y += Math.sin(Math.min(1, t * 1.6) * Math.PI * 0.5) * 0.5 * (1 - Math.max(0, t - 0.6) * 2.1);
        d.position.x -= Math.max(0, (t - 0.25) / 0.75) * 1.85;
      }
    }
    golge.scale.x = 1 + durum.ac * 0.8 + durum.ayrik * 0.35;
    golge.position.x = -durum.ac * 0.9;
  }

  function uzaklik() {
    return durum.uzak * yakin * Math.max(1, 1.32 / oran);
  }

  function ciz(an) {
    istek = 0;
    const dt = Math.min(0.1, (an - son) / 1000 || 0.016);
    son = an;
    if (gecis) {
      gecis.t = Math.min(1, (an - gecis.bas0) / 1000 / gecis.sure);
      const e = yumusak(gecis.t);
      for (const k of ["ac", "ayrik", "uzak"]) durum[k] = gecis.bas[k] + (gecis.bit[k] - gecis.bas[k]) * e;
      durum.hedef.lerpVectors(gecis.bas.hedef, gecis.bit.hedef, e);
      yerlestir();
      if (gecis.t >= 1) gecis = null;
    }
    kontrol.target.copy(durum.hedef);
    kontrol.update(dt);
    const yon = gecici.copy(kamera.position).sub(kontrol.target);
    const l = yon.length();
    const hedefL = uzaklik();
    const yeni = Math.abs(hedefL - l) < 0.002 ? hedefL : l + (hedefL - l) * (1 - Math.exp(-dt * 9));
    kamera.position.copy(kontrol.target).add(yon.setLength(yeni));
    cizici.render(sahne, kamera);
    if (gorunur && !document.hidden && (kontrol.autoRotate || gecis || Math.abs(hedefL - yeni) > 0.002 || an < canli)) iste();
  }
  let canli = 0;
  const iste = () => { if (!istek) istek = requestAnimationFrame(ciz); };
  const uyandir = (ms = 900) => { canli = performance.now() + ms; iste(); };
  kontrol.addEventListener("change", () => uyandir());
  kontrol.addEventListener("start", () => { kontrol.autoRotate = false; tuval.style.cursor = "grabbing"; });
  kontrol.addEventListener("end", () => { tuval.style.cursor = "grab"; });

  function kipSec(k) {
    const bit = { ac: k === 1 ? 1 : 0, ayrik: k === 2 ? 1 : 0, uzak: UZAK[k], hedef: new Vector3().fromArray(HEDEF[k]) };
    gecis = { t: 0, bas0: performance.now(), sure: azHareket ? 0.01 : 1.3, bas: { ...durum, hedef: durum.hedef.clone() }, bit };
    kipDegisti?.(k);
    uyandir();
  }

  const vurgu = new Color("#378add");
  function sec(grup) {
    secili = grup;
    for (const [ad, d] of Object.entries(parcalar)) {
      const bu = grup && grupAdi[ad] === grup;
      d.traverse((o) => {
        if (!o.isMesh) return;
        o.material.emissive.copy(vurgu);
        o.material.emissiveIntensity = bu ? 0.32 : 0;
        o.material.transparent = !!grup && !bu;
        o.material.opacity = grup && !bu ? 0.2 : 1;
        o.material.depthWrite = !grup || bu;
        o.material.needsUpdate = true;
        o.children[0].material.opacity = !grup ? 0.3 : bu ? 0.45 : 0.1;
      });
    }
    secildi?.(grup);
    uyandir();
  }

  /* Dokunulan parçayı bul: sürükleme değilse */
  const isin = new Raycaster();
  const imlec = new Vector2();
  let bas = null;
  const bul = (e) => {
    const k = tuval.getBoundingClientRect();
    imlec.set(((e.clientX - k.left) / k.width) * 2 - 1, -((e.clientY - k.top) / k.height) * 2 + 1);
    isin.setFromCamera(imlec, kamera);
    const v = isin.intersectObjects(model.children, true).find((i) => !secili || i.object.material.opacity === 1) ?? isin.intersectObjects(model.children, true)[0];
    return v ? grupAdi[v.object.userData.parca] : null;
  };
  tuval.addEventListener("pointerdown", (e) => { bas = [e.clientX, e.clientY]; });
  tuval.addEventListener("pointerup", (e) => {
    if (!bas || Math.hypot(e.clientX - bas[0], e.clientY - bas[1]) > 6) return;
    kontrol.autoRotate = false;
    const x = bul(e);
    sec(x && x !== secili ? x : null);
  });

  function boyutla() {
    const { clientWidth: w, clientHeight: h } = kok;
    if (!w || !h) return;
    oran = w / h;
    cizici.setSize(w, h);
    kamera.aspect = oran;
    kamera.updateProjectionMatrix();
    uyandir();
  }
  new ResizeObserver(boyutla).observe(kok);
  new IntersectionObserver(([g]) => { gorunur = g.isIntersecting; if (gorunur) uyandir(); }).observe(kok);
  document.addEventListener("visibilitychange", () => uyandir());

  kok.append(tuval);
  tuval.style.cursor = "grab";
  tuval.setAttribute("aria-hidden", "true"); // aynı bilgi parça listesinde
  yerlestir();
  boyutla();

  return {
    kipSec, sec,
    yaklas(f) { yakin = Math.min(1.5, Math.max(0.45, yakin * f)); uyandir(1500); },
    dondur(derece) { kontrol.autoRotate = false; const a = (derece * Math.PI) / 180; kamera.position.sub(kontrol.target).applyAxisAngle(new Vector3(0, 1, 0), a).add(kontrol.target); uyandir(); },
    sifirla() { yakin = 1; sec(null); kipSec(0); kamera.position.set(2.6, 1.75, 1.75).setLength(uzaklik()); kontrol.autoRotate = !azHareket; uyandir(); },
  };
}
