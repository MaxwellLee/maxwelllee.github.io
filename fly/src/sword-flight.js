import {GLTFLoader, Group, Vector3} from './three.js';

const movementKeys = new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowLeft','ArrowDown','ArrowRight','Space','KeyQ','ControlLeft','ControlRight','ShiftLeft','ShiftRight']);

export class SwordFlight {
  constructor(scene, camera, canvas, grid, bounds, moveFly, clampWorld, cameraBlocked) {
    this.camera = camera;
    this.grid = grid;
    this.bounds = bounds;
    this.moveFly = moveFly;
    this.clampWorld = clampWorld;
    this.cameraBlocked = cameraBlocked;
    this.pos = new Vector3();
    this.vel = new Vector3();
    this.forward = new Vector3();
    this.right = new Vector3();
    this.desired = new Vector3();
    this.eye = new Vector3();
    this.target = new Vector3();
    this.offset = new Vector3();
    this.keys = new Set();
    this.yaw = this.pitch = this.bank = 0;
    this.firstPerson = this.blockInput = false;
    this.burstUntil = this.readyAt = 0;
    this.statusChanged = () => {};
    this.onFirstInput = () => {};
    this.materials = new Map();
    this.rig = new Group();
    this.rig.name = 'Fuyao';
    this.rig.rotation.order = 'YXZ';
    scene.add(this.rig);
    this.fans = [];
    this.modelLoaded = new GLTFLoader().loadAsync('./models/fuyao.glb').then(({scene: model}) => {
      this.rig.add(model);
      model.traverse(node => {
        const mat = node.material;
        if (mat?.emissive && !this.materials.has(mat)) this.materials.set(mat, mat.emissive.clone());
      });
      this.pilot = model.getObjectByName('Pilot');
      this.fans = [0,1,2,3].map(i => model.getObjectByName('Fan' + i));
      this.pilot.visible = !this.firstPerson;
    });
    this.bind(canvas);
  }

  bind(canvas) {
    const clear = () => this.keys.clear();
    window.addEventListener('keydown', event => {
      if (this.blockInput || event.target.matches?.('input,textarea,[contenteditable=true]')) return;
      if (movementKeys.has(event.code)) {
        event.preventDefault();
        this.setControl(event.code, true);
      } else if (!event.repeat && event.code === 'KeyV') this.toggleView();
      else if (!event.repeat && event.code === 'KeyE') this.burst();
    });
    window.addEventListener('keyup', event => this.setControl(event.code, false));
    window.addEventListener('blur', clear);
    document.addEventListener('visibilitychange', () => { if (document.hidden) clear(); });
    document.addEventListener('mousemove', event => {
      if (document.pointerLockElement === canvas || (event.buttons & 1 && event.target === canvas))
        this.look(event.movementX, event.movementY);
    });
    document.addEventListener('pointerlockchange', clear);
    canvas.addEventListener('click', event => {
      if (!this.blockInput && !event.sourceCapabilities?.firesTouchEvents && canvas.requestPointerLock && !document.pointerLockElement)
        canvas.requestPointerLock()?.catch?.(() => {});
    });
    canvas.style.touchAction = 'none';
    let touch;
    canvas.addEventListener('pointerdown', event => {
      if (event.pointerType !== 'touch' || this.blockInput || touch) return;
      touch = {id: event.pointerId, x: event.clientX, y: event.clientY};
      canvas.setPointerCapture(event.pointerId);
    });
    canvas.addEventListener('pointermove', event => {
      if (!touch || touch.id !== event.pointerId) return;
      this.look((event.clientX-touch.x)*1.7,(event.clientY-touch.y)*1.7);
      touch.x = event.clientX; touch.y = event.clientY;
    });
    canvas.addEventListener('lostpointercapture', () => { touch = null; });
  }

  begin() {
    if (this.started) return;
    this.started = true;
    this.onFirstInput();
  }
  setNightLight(blend) {
    // A soft local fill keeps the rider and deck legible in the night skyline.
    for (const [mat, base] of this.materials) {
      const amount = blend * 0.16;
      mat.emissive.setRGB(base.r + mat.color.r*amount, base.g + mat.color.g*amount, base.b + mat.color.b*amount);
    }
  }
  setView(position, target) {
    this.pos.copy(position);
    this.forward.copy(target).sub(position);
    this.yaw = Math.atan2(-this.forward.x, -this.forward.z);
    this.pitch = Math.atan2(this.forward.y, Math.hypot(this.forward.x, this.forward.z));
  }
  setControl(code, down) {
    if (!movementKeys.has(code)) return;
    if (down && !this.blockInput) { this.begin(); this.keys.add(code); }
    else this.keys.delete(code);
  }
  look(dx, dy) {
    if (this.blockInput) return;
    if (dx || dy) this.begin();
    this.yaw -= dx * .0022;
    this.pitch = Math.max(-1.25, Math.min(1.25, this.pitch - dy * .0022));
  }
  toggleView() {
    this.begin();
    this.firstPerson = !this.firstPerson;
    if (this.pilot) this.pilot.visible = !this.firstPerson;
    this.statusChanged();
  }
  burst() {
    const now = performance.now();
    if (this.blockInput || now < this.readyAt) return false;
    this.begin();
    this.burstUntil = now + 1150;
    this.readyAt = now + 5000;
    this.statusChanged();
    return true;
  }
  getState() {
    const now = performance.now();
    return {firstPerson:this.firstPerson, bursting:now < this.burstUntil, cooldown:Math.max(0, Math.ceil((this.readyAt-now)/1000))};
  }

  update(dt) {
    const keys = this.keys, view = this.camera;
    const axis = (pos, alt, neg, other) => Number(keys.has(pos) || keys.has(alt)) - Number(keys.has(neg) || keys.has(other));
    const forward = axis('KeyW','ArrowUp','KeyS','ArrowDown');
    const strafe = axis('KeyD','ArrowRight','KeyA','ArrowLeft');
    const lift = Number(keys.has('Space')) - Number(keys.has('KeyQ') || keys.has('ControlLeft') || keys.has('ControlRight'));
    const sprint = keys.has('ShiftLeft') || keys.has('ShiftRight');
    const state = this.getState();
    const speed = state.bursting && !this.blockInput ? 290 : sprint ? 170 : 72;
    const pitchCos = Math.cos(this.pitch);
    this.forward.set(-Math.sin(this.yaw)*pitchCos, Math.sin(this.pitch), -Math.cos(this.yaw)*pitchCos);
    this.right.set(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    this.desired.copy(this.forward).multiplyScalar(state.bursting && !this.blockInput ? 1 : forward).addScaledVector(this.right, strafe);
    this.desired.y += lift;
    if (this.desired.lengthSq() > 1) this.desired.normalize();
    this.vel.lerp(this.desired.multiplyScalar(speed), 1 - Math.exp(-dt*(state.bursting ? 8 : 5)));
    this.moveFly(this.offset.copy(this.vel).multiplyScalar(dt));
    this.clampWorld();

    const previousYaw = this.previousYaw ?? this.yaw;
    const turnRate = Math.max(-.38,Math.min(.38,(this.yaw-previousYaw)/Math.max(.01,dt)*.12));
    this.previousYaw = this.yaw;
    this.bank += (strafe*.20 - turnRate - this.bank) * (1-Math.exp(-dt*6));
    this.rig.position.copy(this.pos);
    this.rig.rotation.set(-this.pitch*.58, this.yaw+Math.PI, this.bank,'YXZ');
    this.fans.forEach((fan,i) => { if(fan) fan.rotation.y += (i%2 ? -1 : 1)*dt*(15+this.vel.length()*.08); });

    this.eye.copy(this.pos);
    this.eye.y += this.firstPerson ? 1.59 : 1.05;
    let near = .15;
    if (this.firstPerson) {
      view.position.copy(this.eye).addScaledVector(this.forward,.14);
      view.rotation.set(this.pitch,this.yaw,0,'YXZ');
    } else {
      const portrait = view.aspect < .8;
      const boom = portrait ? (state.bursting ? 10.6 : 9.5) : (state.bursting ? 7.1 : 6.25);
      this.offset.copy(this.forward).multiplyScalar(-boom);
      this.offset.addScaledVector(this.right, portrait ? -.18 : -1.16);
      this.offset.y += portrait ? 2.45 : 2.02;
      const target = this.target;
      let fraction = 1;
      for (let i=1;i<=6;i++) {
        target.copy(this.eye).addScaledVector(this.offset,i/6);
        if (this.cameraBlocked(target)) { fraction=(i-1)/6;break; }
      }
      view.position.copy(this.eye).addScaledVector(this.offset,fraction);
      // Use the available chase-camera clearance to preserve road depth precision at altitude.
      near = Math.max(.15, Math.min(1.5, .2 * fraction * boom));
      target.copy(this.eye).addScaledVector(this.forward,11);
      target.y += portrait ? -1.2 : .42;
      view.lookAt(target);
    }
    const fov = state.bursting ? 76 : sprint && this.vel.length()>80 ? 70 : 61;
    const eased = view.fov + (fov-view.fov)*(1-Math.exp(-dt*5));
    if(Math.abs(eased-view.fov)>.012 || view.near!==near){
      view.near=near;view.fov=eased;view.updateProjectionMatrix();
    }
    if(state.cooldown!==this.lastCooldown || state.bursting!==this.lastBurst) {
      this.lastCooldown=state.cooldown;
      this.lastBurst=state.bursting;
      this.statusChanged();
    }
  }
}
