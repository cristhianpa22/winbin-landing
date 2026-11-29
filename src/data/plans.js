export const PLANS = [
  {
    id: 'hardware',
    tag: 'Pago único',
    icon: 'recycling',
    name: 'Caneca inteligente WinBin',
    description: 'La estación que reconoce cartón y botellas y convierte cada depósito en una experiencia para el estudiante.',
    price: '$2.600.000',
    unit: 'COP / pago único por máquina',
    note: 'Incluye ensamblaje, calibración e instalación en sitio.',
    featured: false,
    features: [
      { text: 'Caneca con pantalla táctil y cámara', bold: true, included: true },
      { text: 'Sensores ultrasónicos y servomotores para clasificar', included: true },
      { text: 'Microcontrolador y mini PC integrados', included: true },
      { text: 'Calibración de los compartimentos de botellas y cartón', included: true },
      { text: 'Instalación en el colegio', included: true },
    ],
    cta: { label: 'Cotizar mi caneca', href: '#agendar-demo' },
  },
  {
    id: 'saas',
    tag: 'Licencia mensual',
    icon: 'cloud',
    name: 'Licencia WinBin',
    description: 'El software que convierte el reciclaje en un hábito: app para estudiantes y panel para la administración.',
    price: '$500.000',
    unit: 'COP / mes',
    note: 'Todo el procesamiento de inteligencia artificial en la nube está incluido.',
    featured: true,
    badge: 'Recomendado',
    features: [
      { text: 'App móvil sin límite de estudiantes', bold: true, included: true },
      { text: 'Gamificación y ranking entre estudiantes y salones', included: true },
      { text: 'Panel administrativo para cursos, usuarios y puntajes', included: true },
      { text: 'Reconocimiento de cartón y botellas con IA en la nube', included: true },
      { text: 'Soporte y actualizaciones continuas', included: true },
    ],
    cta: { label: 'Solicitar demostración', href: '#agendar-demo' },
  },
];

export const SUBSCRIPTION_INFO = {
  title: 'Un ecosistema, no solo una caneca',
  text: 'Otras soluciones te venden una caneca costosa que deja el reciclaje escondido. WinBin te entrega un ecosistema completo, con hardware accesible, app, panel y reconocimiento con IA, que transforma el reciclaje en un hábito para toda la comunidad escolar.',
};