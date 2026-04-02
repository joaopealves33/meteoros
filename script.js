/**
 * script.js - Gestão de Interface e Interatividade
 * Controla a navegação entre secções e interações do utilizador.
 */

class AppController {
    constructor() {
        this.sections = document.querySelectorAll('.page-section');
        this.navButtons = document.querySelectorAll('nav button');
        
        this.init();
        // iniciar fundo estrelado quando a app for criada
        this.initStars();
        // ciclo de meteoros automáticos
        setInterval(() => {
            if (Math.random() > 0.7) this.createShootingStar();
        }, 3000);
    }

    init() {
        this.setupNavigation();
        this.setupEventListeners();
        console.log("Sistema de Interface Inicializado.");
    }

    /**
     * Gere a navegação entre as "páginas" do site (SPA)
     * @param {string} sectionId - O ID da secção a mostrar
     */
    showSection(sectionId) {
        this.sections.forEach(section => {
            if (section.id === sectionId) {
                section.style.display = 'block';
                // Pequeno delay para permitir a transição de opacidade via CSS
                setTimeout(() => section.classList.add('active'), 10);
            } else {
                section.classList.remove('active');
                setTimeout(() => {
                    if (!section.classList.contains('active')) {
                        section.style.display = 'none';
                    }
                }, 500);
            }
        });

        // Atualizar estado visual dos botões de navegação
        this.updateNavUI(sectionId);
        
        // Scroll para o topo suavemente
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    updateNavUI(activeId) {
        this.navButtons.forEach(btn => {
            const target = btn.getAttribute('data-target') || btn.getAttribute('onclick') || '';
            if (target.includes(activeId)) {
                btn.classList.add('text-blue-500');
                btn.classList.remove('text-gray-400');
            } else {
                btn.classList.remove('text-blue-500');
                btn.classList.add('text-gray-400');
            }
        });
    }

    setupNavigation() {
        // Tornar a função global para os atributos 'onclick' do HTML
        window.navigateTo = (id) => this.showSection(id);
    }

    setupEventListeners() {


        // quaisqeuier outros botões com data-target poderão navegar
        document.querySelectorAll('button[data-target]').forEach(btn => {
            btn.addEventListener('click', () => {
                const t = btn.getAttribute('data-target');
                if (t) this.showSection(t);
            });
        });

        // Mostrar explicação ao clicar em Galeria
        const galleryAnchor = document.querySelector('a[href="gallery.html"]');
        if (galleryAnchor) {
            galleryAnchor.addEventListener('click', (event) => {
                event.preventDefault();
                const modal = document.getElementById('gallery-info-modal');
                const closeBtn = document.getElementById('gallery-info-close');

                if (modal && closeBtn) {
                    modal.classList.add('active');
                    modal.setAttribute('aria-hidden', 'false');

                    const closeModal = () => {
                        modal.classList.remove('active');
                        modal.setAttribute('aria-hidden', 'true');
                        window.location.href = 'gallery.html';
                    };

                    closeBtn.addEventListener('click', closeModal, { once: true });
                    modal.addEventListener('click', (modalEvent) => {
                        if (modalEvent.target === modal) closeModal();
                    }, { once: true });
                } else {
                    window.location.href = 'gallery.html';
                }
            });
        }

        // Interação nas cartas de meteoros da galeria com explicação detalhada por item
        const details = {
            'Céu Urbano': 'Céu Urbano: nesta cena você vê meteoros sobre uma cidade, mostrando como a poluição luminosa pode reduzir visibilidade. Meteoros aparecem como rastros rápidos; meteoritos são os pedaços que chegam ao solo.',
            'Via Láctea': 'Via Láctea: a galeria mostra a Via Láctea no fundo, ideal para ver meteoros em áreas escuras. Meteoros são fenômenos atmosféricos, não corpos físicos como meteoritos.',
            'Traços de Luz': 'Traços de Luz: meteoros deixam rastros brilhantes ao vaporizar-se na atmosfera. Meteoritos são possíveis fragmentos sobreviventes que fundem ao entrar.',
            'Chuvas de Meteoros': 'Chuvas de Meteoros: eventos especiais com dezenas/milhares de meteoros por hora, vindos de detritos de cometas. Meteoritos podem surgir se um fragmento for grande o suficiente.',
            'Floresta Noturna': 'Floresta Noturna: uma vista natural para observação de meteoros, longe de luz artificial. Meteoritos podem ser encontrados depois da queda em solo frio e firme.',
            'Deserto Estelar': 'Deserto Estelar: locais desertos são ótimos para encontrar meteoritos porque são fáceis de ver contrastando com o terreno.'
        };

        
    }



    // Cria estrelas estáticas de fundo no container #stars-container
    initStars() {
        const container = document.getElementById('stars-container');
        if (!container) return;
        for (let i = 0; i < 150; i++) {
            const star = document.createElement('div');
            star.style.position = 'fixed';
            star.style.left = Math.random() * 100 + 'vw';
            star.style.top = Math.random() * 100 + 'vh';
            star.style.width = Math.random() * 2 + 'px';
            star.style.height = star.style.width;
            star.style.background = 'white';
            star.style.opacity = Math.random();
            star.style.borderRadius = '50%';
            container.appendChild(star);
        }
    }

    // Instancia uma estrela cadente pontual para efeito de meteoros
    createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';

        const startX = Math.random() * window.innerWidth + 200;
        const startY = Math.random() * (window.innerHeight / 2);

        star.style.left = startX + 'px';
        star.style.top = startY + 'px';
        star.style.width = '150px';
        star.style.height = '2px';
        star.style.background = 'linear-gradient(to left, rgba(255,255,255,1), rgba(255,255,255,0))';
        star.style.transform = 'rotate(-35deg)';
        star.style.opacity = '1';
        star.style.animation = 'shoot 1s ease-out forwards';

        document.body.appendChild(star);

        setTimeout(() => {
            star.remove();
        }, 1000);
    }

    // Cria um corpo de meteoro maior que corta a tela
    createMeteorTrail() {
        const meteor = document.createElement('div');
        meteor.className = 'meteor-animation';
        document.body.appendChild(meteor);

        setTimeout(() => {
            meteor.remove();
        }, 1300);
    }
}

// Inicializar a aplicação
 document.addEventListener('DOMContentLoaded', () => {
    window.app = new AppController();
});

const MeteorSystem = {
    settings: {
        debug: false,
        particleCount: 40
    },

    init() {
        console.log("🚀 Sistema Especializado Ativo");
        this.applySmoothEntry();
        this.setupMagneticButtons();
        this.initSpaceEngine();
    },

    // 1. Entrada suave em todos os cards e seções
    applySmoothEntry() {
        const targets = document.querySelectorAll('.meteor-card, section, header');
        targets.forEach((el, index) => {
            el.style.opacity = "0";
            setTimeout(() => {
                el.classList.add('reveal-special');
            }, index * 150);
        });
    },

    // 2. Efeito Magnético nos Botões (Seguindo o mouse levemente)
    setupMagneticButtons() {
        const btns = document.querySelectorAll('.btn-primary');
        btns.forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const rect = btn.getBoundingClientRect();
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                btn.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px) scale(1.05)`;
            });
            btn.addEventListener('mouseleave', () => {
                btn.style.transform = `translate(0, 0) scale(1)`;
            });
        });
    },

    // 3. Engine de Partículas para Profundidade Espacial
    initSpaceEngine() {
        const container = document.getElementById('stars-container');
        if (!container) return;

        for (let i = 0; i < this.settings.particleCount; i++) {
            const p = document.createElement('div');
            const size = Math.random() * 2;
            p.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                background: white;
                top: ${Math.random() * 100}%;
                left: ${Math.random() * 100}%;
                opacity: ${Math.random()};
                box-shadow: 0 0 ${size * 4}px white;
                pointer-events: none;
            `;
            container.appendChild(p);
        }
    }
};

document.addEventListener('DOMContentLoaded', () => MeteorSystem.init());
const NebulaExtras = {
    init() {
        const activateMouseEffect = window.confirm('Ativar cursor especial de meteoro para todas as abas?');
        if (!activateMouseEffect) {
            document.body.classList.remove('custom-cursor-active');
            return;
        }
        document.body.classList.add('custom-cursor-active');
        this.createCursor();
        this.handleInteractions();
    },

    createCursor() {
        const cursor = document.createElement('div');
        cursor.id = 'custom-cursor';
        const dot = document.createElement('div');
        dot.id = 'cursor-dot';
        const miniMeteor = document.createElement('div');
        miniMeteor.id = 'mini-meteor';

        document.body.appendChild(cursor);
        document.body.appendChild(dot);
        document.body.appendChild(miniMeteor);

        document.addEventListener('mousemove', (e) => {
            const x = e.clientX;
            const y = e.clientY;
            cursor.style.left = x + 'px';
            cursor.style.top = y + 'px';
            dot.style.left = x + 'px';
            dot.style.top = y + 'px';
            miniMeteor.style.left = (x + 16) + 'px';
            miniMeteor.style.top = (y + 16) + 'px';
        });
    },

    handleInteractions() {
        const clickables = document.querySelectorAll('button, a, .meteor-card');
        const cursor = document.getElementById('custom-cursor');

        clickables.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('cursor-expand'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('cursor-expand'));
        });
    }
};

NebulaExtras.init();
// Three.js based 3D engine is optional. The full 3D engine is defined later
// and will initialize only if Three.js is available and a container exists.
const Meteor3DEngine = {
    scene: null, camera: null, renderer: null, meteorSystem: null,
    meteorCount: 50, // Defina quantos meteoros você quer (com Instancing, pode ser muito mais!)
    meteorsData: [],

    init() {
        const container = document.getElementById('canvas-container');
        if (!container) return;

        // 1. Configuração Básica da Cena (Three.js)
        this.scene = new THREE.Scene();
        this.camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
        this.camera.position.z = 30; // Afasta a câmera para ver o campo de meteoros

        this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.setPixelRatio(window.devicePixelRatio); // Alta resolução
        container.appendChild(this.renderer.domElement);

        // 2. Criando a Geometria e Material "Bonitis" (Mais detalhado)
        const geometry = new THREE.DodecahedronGeometry(1, 2); // Mais subdivisões = mais detalhes
        
        // Material Phong com brilho e cor aprimorados
        const material = new THREE.MeshPhongMaterial({
            color: 0x555555,        // Cor base da rocha
            shininess: 30,           // Brilho specular
            specular: 0x3b82f6,      // Cor do brilho (Azul Tailwind)
            flatShading: true,        // Visual facetado e realista
            emissive: 0x111111        // Leve luz própria
        });

        // 3. Criando a Geometria Instanciada (Alta Performance)
        this.meteorSystem = new THREE.InstancedMesh(geometry, material, this.meteorCount);
        this.scene.add(this.meteorSystem);

        // 4. Inicializando dados aleatórios para cada meteoro
        const dummy = new THREE.Object3D();
        for (let i = 0; i < this.meteorCount; i++) {
            this.resetMeteor(i, dummy, true); // true = inicialização aleatória na tela
        }

        // 5. Iluminação Cinemática
        const ambientLight = new THREE.AmbientLight(0xffffff, 0.3); // Luz de preenchimento fraca
        this.scene.add(ambientLight);

        // Luz direcional forte (como o Sol) vindo da direita
        const sunLight = new THREE.DirectionalLight(0xffffff, 1);
        sunLight.position.set(5, 3, 5);
        this.scene.add(sunLight);

        // Luz de borda azul (Rim Light) vindo da esquerda
        const rimLight = new THREE.PointLight(0x3b82f6, 1.5, 50);
        rimLight.position.set(-10, -5, -5);
        this.scene.add(rimLight);

        // 6. Loop de Animação e Redimensionamento
        window.addEventListener('resize', () => this.onWindowResize());
        this.animate();
    },

    resetMeteor(i, dummy, randomY = false) {
        // Posição inicial: Canto superior direito
        const x = 20 + Math.random() * 30;
        const y = randomY ? (Math.random() - 0.5) * 40 : 15 + Math.random() * 10;
        const z = (Math.random() - 0.5) * 20; // Profundidade aleatória

        dummy.position.set(x, y, z);
        
        // Rotação aleatória inicial
        dummy.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
        
        // Escala aleatória (tamanhos diferentes)
        const scale = 0.5 + Math.random() * 1.5;
        dummy.scale.set(scale, scale, scale);

        dummy.updateMatrix();
        this.meteorSystem.setMatrixAt(i, dummy.matrix);

        // Dados de movimento (Velocidade e Rotação)
        this.meteorsData[i] = {
            velocityX: 0.1 + Math.random() * 0.2, // Velocidade horizontal aleatória
            velocityY: 0.05 + Math.random() * 0.1, // Velocidade vertical aleatória
            rotX: (Math.random() - 0.5) * 0.02,
            rotY: (Math.random() - 0.5) * 0.02,
            rotZ: (Math.random() - 0.5) * 0.02
        };
    },

    animate() {
        requestAnimationFrame(() => this.animate());

        const dummy = new THREE.Object3D();
        const matrix = new THREE.Matrix4();

        for (let i = 0; i < this.meteorCount; i++) {
            // Recupera a matriz atual do meteoro
            this.meteorSystem.getMatrixAt(i, matrix);
            dummy.position.setFromMatrixPosition(matrix);
            dummy.rotation.setFromMatrixRotation(matrix);
            dummy.scale.setFromMatrixScale(matrix);

            // Aplica Movimento Diagonal (Esquerda e Baixo)
            const data = this.meteorsData[i];
            dummy.position.x -= data.velocityX;
            dummy.position.y -= data.velocityY;

            // Aplica Rotação Contínua
            dummy.rotation.x += data.rotX;
            dummy.rotation.y += data.rotY;
            dummy.rotation.z += data.rotZ;

            // Verifica se saiu da tela (Esquerda ou Baixo) e reseta
            if (dummy.position.x < -40 || dummy.position.y < -25) {
                this.resetMeteor(i, dummy);
            } else {
                dummy.updateMatrix();
                this.meteorSystem.setMatrixAt(i, dummy.matrix);
            }
        }

        // Indica que as instâncias foram atualizadas
        this.meteorSystem.instanceMatrix.needsUpdate = true;
        this.renderer.render(this.scene, this.camera);
    },

    onWindowResize() {
        this.camera.aspect = window.innerWidth / window.innerHeight;
        this.camera.updateProjectionMatrix();
        this.renderer.setSize(window.innerWidth, window.innerHeight);
    }
};

// Inicializa o motor 3D de alta performance
Meteor3DEngine.init();