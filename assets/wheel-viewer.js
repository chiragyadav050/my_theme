/**
 * WheelViewer - Three.js 3D Alloy Wheel Viewer
 * Luxury automotive theme component
 * Requires Three.js r128 loaded globally (window.THREE)
 */
(function () {
  'use strict';

  var THREE = window.THREE;

  var FINISHES = {
    'matte-black': { color: 0x1a1a1a, metalness: 0.3, roughness: 0.8 },
    'gloss-black': { color: 0x0a0a0a, metalness: 0.9, roughness: 0.1 },
    'chrome': { color: 0xcccccc, metalness: 1.0, roughness: 0.05 },
    'bronze': { color: 0x8b6914, metalness: 0.8, roughness: 0.2 },
    'gunmetal': { color: 0x3a3a3a, metalness: 0.85, roughness: 0.15 }
  };

  var DEFAULT_FINISH = 'chrome';

  function WheelViewerInstance() {
    this.container = null;
    this.canvas = null;
    this.renderer = null;
    this.scene = null;
    this.camera = null;
    this.wheelGroup = null;
    this.wheelMeshes = [];
    this.tireMeshes = [];
    this.rotationSpeed = 0.005;
    this.animationId = null;
    this.currentFinish = DEFAULT_FINISH;
    this.isDragging = false;
    this.previousMouse = { x: 0, y: 0 };
    this.rotationTarget = { x: 0, y: 0 };
    this.rotationCurrent = { x: 0, y: 0 };
    this.cameraDistance = 5;
    this.cameraDistanceTarget = 5;
    this.cameraMinDist = 2.5;
    this.cameraMaxDist = 10;
    this.scrollZoomBase = 5;
    this.disposed = false;
    this.boundHandlers = {};
    this.clock = null;
    this.groundMesh = null;
    this.loadedModel = null;
  }

  WheelViewerInstance.prototype.init = function (containerId) {
    if (!THREE) {
      console.warn('WheelViewer: THREE.js is not loaded. Skipping initialization.');
      return this;
    }

    this.container = typeof containerId === 'string'
      ? document.getElementById(containerId)
      : containerId;

    if (!this.container) {
      console.warn('WheelViewer: Container "' + containerId + '" not found.');
      return this;
    }

    this.disposed = false;
    this.clock = new THREE.Clock();

    this._createRenderer();
    this._createScene();
    this._createCamera();
    this._createLights();
    this._createGround();

    var modelPath = this.container.getAttribute('data-model');
    if (modelPath) {
      this._loadGLTFModel(modelPath);
    } else {
      this._createProceduralWheel();
    }

    this._bindEvents();
    this._animate();
    this._bindScrollZoom();

    return this;
  };

  WheelViewerInstance.prototype._createRenderer = function () {
    this.canvas = document.createElement('canvas');
    this.canvas.style.width = '100%';
    this.canvas.style.height = '100%';
    this.canvas.style.display = 'block';
    this.container.appendChild(this.canvas);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      alpha: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(this.container.clientWidth, this.container.clientHeight);
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.2;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setClearColor(0x0b0b0b, 0);
  };

  WheelViewerInstance.prototype._createScene = function () {
    this.scene = new THREE.Scene();
  };

  WheelViewerInstance.prototype._createCamera = function () {
    var aspect = this.container.clientWidth / this.container.clientHeight;
    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 100);
    this.camera.position.set(0, 1.2, this.cameraDistance);
    this.camera.lookAt(0, 0, 0);
  };

  WheelViewerInstance.prototype._createLights = function () {
    var ambientLight = new THREE.AmbientLight(0xffffff, 0.3);
    this.scene.add(ambientLight);

    var hemisphereLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.4);
    hemisphereLight.position.set(0, 10, 0);
    this.scene.add(hemisphereLight);

    // Key light - warm white, top-right
    var keyLight = new THREE.PointLight(0xfff5e6, 1.2, 20);
    keyLight.position.set(4, 5, 3);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.bias = -0.001;
    this.scene.add(keyLight);

    // Fill light - cool blue, left side
    var fillLight = new THREE.PointLight(0x6688cc, 0.6, 15);
    fillLight.position.set(-4, 2, -2);
    this.scene.add(fillLight);

    // Rim light - brand red accent, behind
    var rimLight = new THREE.PointLight(0xe10600, 0.8, 12);
    rimLight.position.set(0, 3, -5);
    this.scene.add(rimLight);

    // Additional spot for dramatic shadow
    var spotLight = new THREE.SpotLight(0xffffff, 0.5, 20, Math.PI / 6, 0.5, 1);
    spotLight.position.set(2, 8, 4);
    spotLight.castShadow = true;
    spotLight.shadow.mapSize.width = 1024;
    spotLight.shadow.mapSize.height = 1024;
    this.scene.add(spotLight);
    spotLight.target.position.set(0, 0, 0);
    this.scene.add(spotLight.target);
  };

  WheelViewerInstance.prototype._createGround = function () {
    var groundGeo = new THREE.PlaneGeometry(20, 20);
    var groundMat = new THREE.ShadowMaterial({ opacity: 0.3 });
    this.groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this.groundMesh.rotation.x = -Math.PI / 2;
    this.groundMesh.position.y = -1.8;
    this.groundMesh.receiveShadow = true;
    this.scene.add(this.groundMesh);
  };

  WheelViewerInstance.prototype._createProceduralWheel = function () {
    this.wheelGroup = new THREE.Group();
    this.wheelMeshes = [];
    this.tireMeshes = [];

    var finish = FINISHES[this.currentFinish] || FINISHES[DEFAULT_FINISH];

    var wheelMaterial = new THREE.MeshStandardMaterial({
      color: finish.color,
      metalness: finish.metalness,
      roughness: finish.roughness,
      envMapIntensity: 1.0
    });

    var tireMaterial = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a,
      metalness: 0.0,
      roughness: 0.9
    });

    // Tire - outer rubber (torus around the rim)
    var tireGeo = new THREE.TorusGeometry(1.6, 0.35, 24, 64);
    var tireMesh = new THREE.Mesh(tireGeo, tireMaterial);
    tireMesh.castShadow = true;
    tireMesh.receiveShadow = true;
    this.wheelGroup.add(tireMesh);
    this.tireMeshes.push(tireMesh);

    // Tire sidewall detail - inner torus
    var sidewallGeo = new THREE.TorusGeometry(1.6, 0.28, 16, 64);
    var sidewallMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.0,
      roughness: 0.95
    });
    var sidewallMesh = new THREE.Mesh(sidewallGeo, sidewallMat);
    sidewallMesh.position.z = 0.05;
    this.wheelGroup.add(sidewallMesh);
    this.tireMeshes.push(sidewallMesh);

    // Outer lip ring
    var lipGeo = new THREE.TorusGeometry(1.35, 0.06, 16, 64);
    var lipMesh = new THREE.Mesh(lipGeo, wheelMaterial.clone());
    lipMesh.castShadow = true;
    this.wheelGroup.add(lipMesh);
    this.wheelMeshes.push(lipMesh);

    // Inner lip ring
    var innerLipGeo = new THREE.TorusGeometry(1.28, 0.04, 12, 64);
    var innerLipMesh = new THREE.Mesh(innerLipGeo, wheelMaterial.clone());
    this.wheelGroup.add(innerLipMesh);
    this.wheelMeshes.push(innerLipMesh);

    // Barrel / rim face (flat cylinder behind the spokes)
    var barrelGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.25, 64, 1, true);
    var barrelMesh = new THREE.Mesh(barrelGeo, wheelMaterial.clone());
    barrelMesh.rotation.x = Math.PI / 2;
    barrelMesh.castShadow = true;
    this.wheelGroup.add(barrelMesh);
    this.wheelMeshes.push(barrelMesh);

    // Rim face plate (disc behind spokes)
    var facePlateGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.04, 64);
    var facePlateMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      metalness: 0.5,
      roughness: 0.6
    });
    var facePlateMesh = new THREE.Mesh(facePlateGeo, facePlateMat);
    facePlateMesh.rotation.x = Math.PI / 2;
    facePlateMesh.position.z = -0.12;
    this.wheelGroup.add(facePlateMesh);

    // Center hub
    var hubGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.2, 32);
    var hubMesh = new THREE.Mesh(hubGeo, wheelMaterial.clone());
    hubMesh.rotation.x = Math.PI / 2;
    hubMesh.position.z = 0.1;
    hubMesh.castShadow = true;
    this.wheelGroup.add(hubMesh);
    this.wheelMeshes.push(hubMesh);

    // Center hub cap (raised center)
    var hubCapGeo = new THREE.CylinderGeometry(0.2, 0.22, 0.08, 32);
    var hubCapMesh = new THREE.Mesh(hubCapGeo, wheelMaterial.clone());
    hubCapMesh.rotation.x = Math.PI / 2;
    hubCapMesh.position.z = 0.2;
    hubCapMesh.castShadow = true;
    this.wheelGroup.add(hubCapMesh);
    this.wheelMeshes.push(hubCapMesh);

    // Center bore ring
    var boreGeo = new THREE.TorusGeometry(0.15, 0.02, 8, 32);
    var boreMesh = new THREE.Mesh(boreGeo, wheelMaterial.clone());
    boreMesh.position.z = 0.24;
    this.wheelGroup.add(boreMesh);
    this.wheelMeshes.push(boreMesh);

    // Spokes - 6 split-spoke design (12 individual spokes in pairs)
    var spokeCount = 6;
    var spokeAngleStep = (Math.PI * 2) / spokeCount;

    for (var i = 0; i < spokeCount; i++) {
      var angle = i * spokeAngleStep;

      // Main spoke (wider near hub, narrower at rim)
      this._createSpoke(angle, -0.04, wheelMaterial, 0.07);
      // Split spoke partner (slightly offset)
      this._createSpoke(angle + 0.12, 0.04, wheelMaterial, 0.05);
    }

    // Lug nuts around hub
    var lugCount = 5;
    var lugAngleStep = (Math.PI * 2) / lugCount;
    for (var j = 0; j < lugCount; j++) {
      var lugAngle = j * lugAngleStep;
      var lugGeo = new THREE.CylinderGeometry(0.03, 0.03, 0.08, 8);
      var lugMesh = new THREE.Mesh(lugGeo, wheelMaterial.clone());
      lugMesh.rotation.x = Math.PI / 2;
      lugMesh.position.x = Math.cos(lugAngle) * 0.22;
      lugMesh.position.y = Math.sin(lugAngle) * 0.22;
      lugMesh.position.z = 0.2;
      this.wheelGroup.add(lugMesh);
      this.wheelMeshes.push(lugMesh);
    }

    // Position the whole wheel group
    this.wheelGroup.rotation.x = Math.PI / 12;
    this.scene.add(this.wheelGroup);
  };

  WheelViewerInstance.prototype._createSpoke = function (angle, zOffset, material, width) {
    var spokeLength = 0.98;
    var hubRadius = 0.3;
    var rimRadius = 1.28;
    var midRadius = (hubRadius + rimRadius) / 2;

    // Spoke as a tapered box
    var spokeGeo = new THREE.BoxGeometry(width, spokeLength, 0.08);

    // Taper the spoke: narrower at the rim end
    var positions = spokeGeo.attributes.position;
    for (var v = 0; v < positions.count; v++) {
      var py = positions.getY(v);
      var normalizedY = (py + spokeLength / 2) / spokeLength;
      var taperFactor = 1.0 - normalizedY * 0.35;
      positions.setX(v, positions.getX(v) * taperFactor);
    }
    positions.needsUpdate = true;
    spokeGeo.computeVertexNormals();

    var spokeMesh = new THREE.Mesh(spokeGeo, material.clone());

    // Position the spoke: centered between hub and rim
    spokeMesh.position.x = Math.cos(angle) * midRadius;
    spokeMesh.position.y = Math.sin(angle) * midRadius;
    spokeMesh.position.z = zOffset;

    // Rotate to point outward from center
    spokeMesh.rotation.z = angle - Math.PI / 2;

    spokeMesh.castShadow = true;
    spokeMesh.receiveShadow = true;

    this.wheelGroup.add(spokeMesh);
    this.wheelMeshes.push(spokeMesh);
  };

  WheelViewerInstance.prototype._loadGLTFModel = function (url) {
    var self = this;

    // Check if GLTFLoader is available from Three.js examples
    var GLTFLoader = null;
    if (THREE.GLTFLoader) {
      GLTFLoader = THREE.GLTFLoader;
    } else if (window.GLTFLoader) {
      GLTFLoader = window.GLTFLoader;
    }

    if (!GLTFLoader) {
      console.warn('WheelViewer: GLTFLoader not available. Falling back to procedural wheel.');
      this._createProceduralWheel();
      return;
    }

    var loader = new GLTFLoader();
    loader.load(
      url,
      function (gltf) {
        if (self.disposed) return;

        self.loadedModel = gltf.scene;
        self.loadedModel.traverse(function (child) {
          if (child.isMesh) {
            child.castShadow = true;
            child.receiveShadow = true;
          }
        });

        // Auto-center and scale the model
        var box = new THREE.Box3().setFromObject(self.loadedModel);
        var center = box.getCenter(new THREE.Vector3());
        var size = box.getSize(new THREE.Vector3());
        var maxDim = Math.max(size.x, size.y, size.z);
        var scale = 2.5 / maxDim;

        self.loadedModel.scale.setScalar(scale);
        self.loadedModel.position.sub(center.multiplyScalar(scale));

        self.wheelGroup = new THREE.Group();
        self.wheelGroup.add(self.loadedModel);
        self.scene.add(self.wheelGroup);
      },
      undefined,
      function (error) {
        console.warn('WheelViewer: Failed to load model:', error);
        self._createProceduralWheel();
      }
    );
  };

  WheelViewerInstance.prototype.setFinish = function (finishName) {
    if (!FINISHES[finishName]) {
      console.warn('WheelViewer: Unknown finish "' + finishName + '"');
      return;
    }

    this.currentFinish = finishName;
    var finish = FINISHES[finishName];

    for (var i = 0; i < this.wheelMeshes.length; i++) {
      var mesh = this.wheelMeshes[i];
      if (mesh.material) {
        mesh.material.color.setHex(finish.color);
        mesh.material.metalness = finish.metalness;
        mesh.material.roughness = finish.roughness;
        mesh.material.needsUpdate = true;
      }
    }
  };

  WheelViewerInstance.prototype.setRotationSpeed = function (speed) {
    this.rotationSpeed = speed;
  };

  WheelViewerInstance.prototype.resize = function () {
    if (!this.container || !this.renderer || !this.camera) return;

    var width = this.container.clientWidth;
    var height = this.container.clientHeight;

    if (width === 0 || height === 0) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
  };

  WheelViewerInstance.prototype._bindEvents = function () {
    var self = this;

    // Resize handler
    this.boundHandlers.resize = function () {
      self.resize();
    };
    window.addEventListener('resize', this.boundHandlers.resize);

    // Mouse events for orbit control
    this.boundHandlers.mousedown = function (e) {
      self.isDragging = true;
      self.previousMouse.x = e.clientX;
      self.previousMouse.y = e.clientY;
    };

    this.boundHandlers.mousemove = function (e) {
      if (!self.isDragging) return;
      var dx = e.clientX - self.previousMouse.x;
      var dy = e.clientY - self.previousMouse.y;
      self.rotationTarget.y += dx * 0.005;
      self.rotationTarget.x += dy * 0.005;
      self.rotationTarget.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, self.rotationTarget.x));
      self.previousMouse.x = e.clientX;
      self.previousMouse.y = e.clientY;
    };

    this.boundHandlers.mouseup = function () {
      self.isDragging = false;
    };

    this.boundHandlers.wheel = function (e) {
      e.preventDefault();
      self.cameraDistanceTarget += e.deltaY * 0.005;
      self.cameraDistanceTarget = Math.max(self.cameraMinDist, Math.min(self.cameraMaxDist, self.cameraDistanceTarget));
    };

    this.canvas.addEventListener('mousedown', this.boundHandlers.mousedown);
    window.addEventListener('mousemove', this.boundHandlers.mousemove);
    window.addEventListener('mouseup', this.boundHandlers.mouseup);
    this.canvas.addEventListener('wheel', this.boundHandlers.wheel, { passive: false });

    // Touch events
    this.boundHandlers.touchstart = function (e) {
      if (e.touches.length === 1) {
        self.isDragging = true;
        self.previousMouse.x = e.touches[0].clientX;
        self.previousMouse.y = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        self.isDragging = false;
        self._pinchStartDist = self._getTouchDistance(e.touches);
        self._pinchStartZoom = self.cameraDistanceTarget;
      }
    };

    this.boundHandlers.touchmove = function (e) {
      e.preventDefault();
      if (e.touches.length === 1 && self.isDragging) {
        var dx = e.touches[0].clientX - self.previousMouse.x;
        var dy = e.touches[0].clientY - self.previousMouse.y;
        self.rotationTarget.y += dx * 0.005;
        self.rotationTarget.x += dy * 0.005;
        self.rotationTarget.x = Math.max(-Math.PI / 3, Math.min(Math.PI / 3, self.rotationTarget.x));
        self.previousMouse.x = e.touches[0].clientX;
        self.previousMouse.y = e.touches[0].clientY;
      } else if (e.touches.length === 2 && self._pinchStartDist) {
        var currentDist = self._getTouchDistance(e.touches);
        var ratio = self._pinchStartDist / currentDist;
        self.cameraDistanceTarget = self._pinchStartZoom * ratio;
        self.cameraDistanceTarget = Math.max(self.cameraMinDist, Math.min(self.cameraMaxDist, self.cameraDistanceTarget));
      }
    };

    this.boundHandlers.touchend = function () {
      self.isDragging = false;
      self._pinchStartDist = null;
    };

    this.canvas.addEventListener('touchstart', this.boundHandlers.touchstart, { passive: false });
    this.canvas.addEventListener('touchmove', this.boundHandlers.touchmove, { passive: false });
    this.canvas.addEventListener('touchend', this.boundHandlers.touchend);
  };

  WheelViewerInstance.prototype._getTouchDistance = function (touches) {
    var dx = touches[0].clientX - touches[1].clientX;
    var dy = touches[0].clientY - touches[1].clientY;
    return Math.sqrt(dx * dx + dy * dy);
  };

  WheelViewerInstance.prototype._bindScrollZoom = function () {
    var self = this;
    this.boundHandlers.scroll = function () {
      if (!self.container) return;
      var rect = self.container.getBoundingClientRect();
      var viewportHeight = window.innerHeight;
      var scrollProgress = Math.max(0, Math.min(1, 1 - (rect.bottom / (viewportHeight + rect.height))));
      self.scrollZoomBase = 5 - scrollProgress * 1.2;
      if (!self.isDragging) {
        self.cameraDistanceTarget = self.scrollZoomBase;
      }
    };
    window.addEventListener('scroll', this.boundHandlers.scroll, { passive: true });
  };

  WheelViewerInstance.prototype._animate = function () {
    var self = this;

    function loop() {
      if (self.disposed) return;
      self.animationId = requestAnimationFrame(loop);

      // Auto rotation
      if (self.wheelGroup && !self.isDragging) {
        self.wheelGroup.rotation.y += self.rotationSpeed;
      }

      // Smooth orbit interpolation
      self.rotationCurrent.x += (self.rotationTarget.x - self.rotationCurrent.x) * 0.08;
      self.rotationCurrent.y += (self.rotationTarget.y - self.rotationCurrent.y) * 0.08;

      // Smooth zoom
      self.cameraDistance += (self.cameraDistanceTarget - self.cameraDistance) * 0.08;

      // Update camera position based on orbit angles
      if (self.camera) {
        var phi = self.rotationCurrent.x + Math.PI / 12;
        var theta = self.rotationCurrent.y;

        self.camera.position.x = self.cameraDistance * Math.sin(theta) * Math.cos(phi);
        self.camera.position.y = self.cameraDistance * Math.sin(phi);
        self.camera.position.z = self.cameraDistance * Math.cos(theta) * Math.cos(phi);

        self.camera.lookAt(0, 0, 0);
      }

      if (self.renderer && self.scene && self.camera) {
        self.renderer.render(self.scene, self.camera);
      }
    }

    loop();
  };

  WheelViewerInstance.prototype.dispose = function () {
    this.disposed = true;

    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }

    // Remove event listeners
    if (this.canvas) {
      this.canvas.removeEventListener('mousedown', this.boundHandlers.mousedown);
      this.canvas.removeEventListener('wheel', this.boundHandlers.wheel);
      this.canvas.removeEventListener('touchstart', this.boundHandlers.touchstart);
      this.canvas.removeEventListener('touchmove', this.boundHandlers.touchmove);
      this.canvas.removeEventListener('touchend', this.boundHandlers.touchend);
    }

    window.removeEventListener('mousemove', this.boundHandlers.mousemove);
    window.removeEventListener('mouseup', this.boundHandlers.mouseup);
    window.removeEventListener('resize', this.boundHandlers.resize);
    window.removeEventListener('scroll', this.boundHandlers.scroll);

    // Dispose Three.js objects
    if (this.scene) {
      this.scene.traverse(function (obj) {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          if (Array.isArray(obj.material)) {
            obj.material.forEach(function (mat) { mat.dispose(); });
          } else {
            obj.material.dispose();
          }
        }
      });
    }

    if (this.renderer) {
      this.renderer.dispose();
      this.renderer.forceContextLoss();
    }

    if (this.canvas && this.canvas.parentNode) {
      this.canvas.parentNode.removeChild(this.canvas);
    }

    this.scene = null;
    this.camera = null;
    this.renderer = null;
    this.canvas = null;
    this.wheelGroup = null;
    this.wheelMeshes = [];
    this.tireMeshes = [];
    this.boundHandlers = {};
  };

  // Public API - factory that can create multiple instances
  window.WheelViewer = {
    _instances: {},

    init: function (containerId) {
      var instance = new WheelViewerInstance();
      instance.init(containerId);
      this._instances[containerId] = instance;
      return instance;
    },

    setFinish: function (finishName, containerId) {
      if (containerId && this._instances[containerId]) {
        this._instances[containerId].setFinish(finishName);
      } else {
        var keys = Object.keys(this._instances);
        for (var i = 0; i < keys.length; i++) {
          this._instances[keys[i]].setFinish(finishName);
        }
      }
    },

    setRotationSpeed: function (speed, containerId) {
      if (containerId && this._instances[containerId]) {
        this._instances[containerId].setRotationSpeed(speed);
      } else {
        var keys = Object.keys(this._instances);
        for (var i = 0; i < keys.length; i++) {
          this._instances[keys[i]].setRotationSpeed(speed);
        }
      }
    },

    resize: function (containerId) {
      if (containerId && this._instances[containerId]) {
        this._instances[containerId].resize();
      } else {
        var keys = Object.keys(this._instances);
        for (var i = 0; i < keys.length; i++) {
          this._instances[keys[i]].resize();
        }
      }
    },

    dispose: function (containerId) {
      if (containerId && this._instances[containerId]) {
        this._instances[containerId].dispose();
        delete this._instances[containerId];
      } else {
        var keys = Object.keys(this._instances);
        for (var i = 0; i < keys.length; i++) {
          this._instances[keys[i]].dispose();
        }
        this._instances = {};
      }
    },

    getInstance: function (containerId) {
      return this._instances[containerId] || null;
    }
  };
})();
