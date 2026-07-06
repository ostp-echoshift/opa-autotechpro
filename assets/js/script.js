/* =============================================================================
   OPA AutoTechPro - script.js
   Controlador Principal | Sistema de Servicios Automotrices
   =============================================================================
   Autor: Chavalow Rider | OSTP Agent
   Proyecto: OPA AutoTechPro
   Descripción: Gestión de servicios, diagnósticos y solicitudes WhatsApp
   Versión: 1.0.0 | 2026
   ============================================================================= */

document.addEventListener('DOMContentLoaded', function() {

    // =============================================================================
    // CONFIGURACIÓN OPA AUTOTECHPRO
    // =============================================================================
    const CONFIG = {
        whatsappNumber: '5500000000',
        siteUrl: 'https://opa-autotechpro.github.io',
        companyName: 'OPA AutoTechPro',
        location: 'Ciudad de México, C.P. 01000, México',
        useSubfolder: false
    };

    // =============================================================================
    // ELEMENTOS DEL DOM
    // =============================================================================
    const servicesGrid = document.querySelector('.services-grid') || document.querySelector('.catalog-grid');
    const searchInput = document.getElementById('searchInput');

    // =============================================================================
    // DATOS DE SERVICIOS AUTOMOTRICES
    // =============================================================================
    const servicesData = [
        // MOTOR
        { code: 'SRV-M001', name: 'Diagnóstico Computarizado Motor', description: 'Escaneo OBD-II multimarca con equipo Bosch y Launch', image: 'diagnostico.png', category: 'motor', duration: '45 min' },
        { code: 'SRV-M002', name: 'Reparación Motor Mayor', description: 'Rectificado, anillado y armado completo de motores diésel y gasolina', image: 'rep-motor.png', category: 'motor', duration: '5-7 días' },
        { code: 'SRV-M003', name: 'Servicio Motor Diésel', description: 'Inyectores, bomba de alta presión, turbo y sistema common rail', image: 'diesel.png', category: 'motor', duration: '2-3 días' },
        
        // TRANSMISIÓN
        { code: 'SRV-T001', name: 'Transmisión Automática', description: 'Diagnóstico, reparación y reconstrucción de cajas automáticas CVT/DSG', image: 'transmision.png', category: 'transmision', duration: '3-5 días' },
        { code: 'SRV-T002', name: 'Embrague y Clutch', description: 'Cambio de kit de embrague, volante bimasa y sistemas hidráulicos', image: 'clutch.png', category: 'transmision', duration: '1-2 días' },
        
        // FRENOS Y SUSPENSIÓN
        { code: 'SRV-F001', name: 'Sistema de Frenos', description: 'Balatas, discos, calipers, ABS y líquido de frenos DOT 4/5.1', image: 'frenos.png', category: 'frenos', duration: '2-4 horas' },
        { code: 'SRV-F002', name: 'Suspensión y Dirección', description: 'Amortiguadores, rótulas, terminales, alineación y balanceo', image: 'suspension.png', category: 'frenos', duration: '3-5 horas' },
        
        // ELÉCTRICO
        { code: 'SRV-E001', name: 'Sistema Eléctrico', description: 'Alternador, marcha, arneses, computadoras y diagnóstico electrónico', image: 'electrico.png', category: 'electrico', duration: '1-3 días' },
        { code: 'SRV-E002', name: 'Aire Acondicionado', description: 'Recarga de gas R134a/R1234yf, compresor y detección de fugas', image: 'ac.png', category: 'electrico', duration: '2-3 horas' },
        
        // SERVICIOS GENERALES
        { code: 'SRV-G001', name: 'Servicio Mayor 60,000 km', description: 'Aceite sintético, filtros, bujías, bandas y revisión de 87 puntos', image: 'servicio-mayor.png', category: 'general', duration: '4-6 horas' },
        { code: 'SRV-G002', name: 'Verificación Vehicular', description: 'Ajuste de emisiones, afinación y preparación para verificación', image: 'verificacion.png', category: 'general', duration: '2 horas' },
        { code: 'SRV-G003', name: 'Diagnóstico Inicial', description: 'Evaluación completa del vehículo con reporte técnico detallado', image: 'diagnostico.png', category: 'general', duration: '1 hora' }
    ];

    // =============================================================================
    // FUNCIÓN: Obtener ruta correcta de imagen
    // =============================================================================
    function getImagePath(item) {
        const basePath = CONFIG.useSubfolder ? '/Frontend' : '';
        return `${basePath}/assets/img/ui/${item.image}`;
    }

    // =============================================================================
    // FUNCIÓN PRINCIPAL: Crear mensaje de solicitud de diagnóstico
    // =============================================================================
    function createServiceRequest(item) {
        const serviceUrl = `${CONFIG.siteUrl}/servicios/${item.category}.html?srv=${item.code}`;
        
        const message = `🔧 ${CONFIG.companyName} - SOLICITUD DE DIAGNÓSTICO 🔧

━━━━━━━━━━━━━━━━━━━━━
🛠️ *SERVICIO REQUERIDO:*
└─ ${item.name}

🆔 *CÓDIGO DE SERVICIO:*
└─ ${item.code}

📋 *DESCRIPCIÓN:*
└─ ${item.description}

⏱️ *TIEMPO ESTIMADO:*
└─ ${item.duration}

━━━━━━━━━━━━━━━━━━━━━
🔗 *DETALLES DEL SERVICIO:*
${serviceUrl}
━━━━━━━━━━━━━━━━━━━━━

⏱️ Fecha: ${new Date().toLocaleDateString('es-MX')}
📍 Taller: ${CONFIG.companyName} - ${CONFIG.location}

_🔍 Solicito agendar diagnóstico y cotización_`;

        return encodeURIComponent(message);
    }

    // =============================================================================
    // FUNCIÓN: Redirigir a WhatsApp con solicitud
    // =============================================================================
    function redirectToWhatsApp(item) {
        const cleanNumber = CONFIG.whatsappNumber.replace(/\D/g, '');
        const message = createServiceRequest(item);
        const whatsappUrl = `https://wa.me/${cleanNumber}?text=${message}`;
        
        window.open(whatsappUrl, '_blank');
        showNotification('✅ Solicitud enviada a WhatsApp', 'success');
        logConsultation(item);
    }

    // =============================================================================
    // FUNCIÓN: Manejar clic en botón de solicitud
    // =============================================================================
    function handleServiceRequest(event) {
        const button = event.currentTarget;
        const serviceCode = button.dataset.code;
        
        const item = servicesData.find(s => s.code === serviceCode);
        
        if (item) {
            redirectToWhatsApp(item);
        } else {
            console.error('Servicio no encontrado:', serviceCode);
            showNotification('❌ Error al generar la solicitud', 'error');
        }
    }

    // =============================================================================
    // FUNCIÓN: Registrar consultas (analytics local)
    // =============================================================================
    function logConsultation(item) {
        const consultations = JSON.parse(localStorage.getItem('opa_consultations') || '[]');
        consultations.push({
            serviceCode: item.code,
            serviceName: item.name,
            category: item.category,
            timestamp: new Date().toISOString(),
            date: new Date().toLocaleDateString('es-MX')
        });
        localStorage.setItem('opa_consultations', JSON.stringify(consultations.slice(-20)));
    }

    // =============================================================================
    // FUNCIÓN: Mostrar notificación HUD
    // =============================================================================
    function showNotification(message, type = 'info') {
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = 'notification';
        
        const bgColor = type === 'success' ? '#D71513' : type === 'error' ? '#580300' : '#05060A';
        const borderColor = type === 'success' ? '#D71513' : '#580300';
        
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 15px 25px;
            background: ${bgColor};
            border-left: 3px solid ${borderColor};
            color: #D3D3D3;
            border-radius: 4px;
            box-shadow: 0 0 20px rgba(215, 21, 19, 0.3);
            z-index: 10000;
            font-family: 'Rajdhani', sans-serif;
            font-weight: 500;
            letter-spacing: 0.5px;
            animation: slideIn 0.3s ease;
            backdrop-filter: blur(10px);
        `;
        
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }

    // =============================================================================
    // FUNCIÓN: Filtrar servicios
    // =============================================================================
    function filterServices(searchTerm) {
        if (!servicesGrid) return;
        
        const cards = servicesGrid.querySelectorAll('.service-card, .product-card');
        const term = searchTerm.toLowerCase().trim();
        
        cards.forEach(card => {
            const serviceCode = card.querySelector('.service-code, .part-number')?.textContent.toLowerCase() || '';
            const serviceName = card.querySelector('.service-name, .part-description')?.textContent.toLowerCase() || '';
            
            if (serviceCode.includes(term) || serviceName.includes(term)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    }

    // =============================================================================
    // FUNCIÓN: Copiar dirección del taller
    // =============================================================================
    window.copyAddress = function() {
        navigator.clipboard.writeText(CONFIG.location).then(() => {
            showNotification("📍 Dirección del taller copiada", "success");
        }).catch(err => {
            console.error("Error al copiar: ", err);
            showNotification("❌ Error al copiar la dirección", "error");
        });
    };

    // =============================================================================
    // RENDERIZADO DE SERVICIOS
    // =============================================================================
    function renderServices(data = servicesData) {
        if (!servicesGrid) return;

        servicesGrid.innerHTML = '';

        if (data.length === 0) {
            servicesGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-tools"></i>
                    <p>No hay servicios disponibles en esta categoría</p>
                </div>
            `;
            return;
        }

        data.forEach(item => {
            const card = document.createElement('div');
            card.className = 'service-card product-card';
            card.setAttribute('data-category', item.category || 'general');

            card.innerHTML = `
                <div class="product-image-frame">
                    <div class="quantum-corner corner-1"></div>
                    <div class="quantum-corner corner-2"></div>
                    <div class="quantum-corner corner-3"></div>
                    <div class="quantum-corner corner-4"></div>

                    <div class="part-indicator">
                        <i class="fas fa-wrench"></i> ${(item.category || 'general').toUpperCase()}
                    </div>

                    <div class="scale-bar"></div>

                    <div class="image-container">
                        <img src="assets/img/ui/${item.image}" 
                             alt="${item.name}"
                             loading="lazy"
                             onerror="this.src='assets/img/ui/diagnostico.png'">
                    </div>

                    <div class="image-overlay">
                        <span><i class="fas fa-cogs"></i> ${item.name.substring(0, 25)}${item.name.length > 25 ? '…' : ''}</span>
                    </div>
                </div>

                <div class="product-info">
                    <span class="part-number service-code">${item.code}</span>
                    <div class="part-description service-name">${item.name}</div>
                    
                    <div class="part-location">
                        <i class="fas fa-clock"></i>
                        <span>${item.duration}</span>
                        <span class="stock-badge">Disponible</span>
                    </div>

                    <button class="whatsapp-btn service-request-btn" 
                            data-code="${item.code}"
                            data-name="${item.name}">
                        <i class="fab fa-whatsapp"></i> Solicitar Diagnóstico
                    </button>
                </div>
            `;

            servicesGrid.appendChild(card);
        });

        document.querySelectorAll('.service-request-btn').forEach(btn => {
            btn.addEventListener('click', handleServiceRequest);
        });
    }

    // =============================================================================
    // ESTILOS DE ANIMACIÓN HUD
    // =============================================================================
    function addAnimationStyles() {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(100%);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(100%);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // =============================================================================
    // INICIALIZACIÓN DEL SISTEMA
    // =============================================================================
    function init() {
        addAnimationStyles();
        
        renderServices();
        
        if (searchInput) {
            searchInput.addEventListener('input', (e) => filterServices(e.target.value));
        }
        
        setTimeout(() => {
            showNotification(`⚡ Bienvenido a ${CONFIG.companyName}`, 'info');
        }, 1000);
        
        console.log('✅ Sistema OPA AutoTechPro inicializado');
        console.log('📱 WhatsApp:', CONFIG.whatsappNumber);
        console.log('🌐 Sitio:', CONFIG.siteUrl);
        console.log('📍 Ubicación:', CONFIG.location);
    }

    init();
});