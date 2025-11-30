
'use client';

type Translations = {
    [key: string]: {
        nav: {
            home: string;
            about: string;
            contact: string;
            privacy: string;
            terms: string;
            info: string;
        },
        humanizerForm: {
            humanizerTab: string;
            emailTab: string;
            yourText: string;
            humanizerPlaceholder: string;
            style: string;
            selectStyle: string;
            styleOptions: {
                "Human Casual": string;
                "Professional": string;
                "Academic": string;
                "Creative": string;
                "Story-like": string;
                "Ultra Humanized": string;
                "SEO-friendly": string;
                "Simple English": string;
                "Kid-friendly": string;
                "Expert tone": string;
            },
            length: string;
            lengthOptions: {
                shorter: string;
                same: string;
                longer: string;
            },
            creativity: string;
            tone: string;
            extraFeatures: string;
            extraFeaturesOptions: {
                removeAITone: string;
                creativeEnhancement: string;
                simplifyComplexText: string;
                professionalRewrite: string;
                seoRewrite: string;
                grammarCheck: string;
                toneAdjustment: string;
                sentenceBySentence: string;
                paraphrasedVersions: string;
                multipleVariations: string;
            },
            humanizing: string;
            humanizeText: string;
            email: {
                topic: string;
                topicPlaceholder: string;
                recipient: string;
                recipientPlaceholder: string;
                selectTone: string;
                toneOptions: {
                    Professional: string;
                    Casual: string;
                    Friendly: string;
                    Formal: string;
                },
                writing: string;
                writeEmail: string;
            },
            output: {
                title: string;
                description: string;
                tabs: {
                    humanized: string;
                    simplified: string;
                    professional: string;
                },
                placeholder: {
                    humanizer: string;
                    email: string;
                }
            },
            copied: string;
        },
        about: {
            title: string;
            subtitle: string;
            missionTitle: string;
            missionText: string;
            achieveTitle: string;
            features: string[];
            whatWeDoTitle: string;
            whatWeDo: { title: string; description: string; }[];
            whyWeExistTitle: string;
            whyWeExistSubtitle: string;
            whyWeExistItems: string[];
            visionTitle: string;
            visionText: string;
        },
        contact: {
            title: string;
            subtitle: string;
            emailSupportTitle: string;
            emailSupportDesc: string;
            email: string;
            websiteTitle: string;
            websiteDesc: string;
            websiteUrl: string;
            helpWithTitle: string;
            contactPoints: { text: string }[];
            feedbackTitle: string;
            feedbackDesc: string;
        },
        info: {
            title: string;
            subtitle: string;
            comparisonTitle: string;
            comparisonHeaders: string[];
            comparisonPoints: { feature: string; humanizer: string; chatGPT: string; }[];
            faqTitle: string;
            faqs: { question: string; answer: string; }[];
        },
        privacy: {
            title: string;
            subtitle: string;
            lastUpdated: string;
            sections: { title: string; points: string[]; }[];
            policyChangesTitle: string;
            policyChangesDesc: string;
        },
        terms: {
            title: string;
            subtitle: string;
            termsSections: { title: string; content: string; }[];
            contactTitle: string;
            contactDesc: string;
            contactEmail: string;
        }
    }
};

export const translations: Translations = {
    en: {
        nav: {
            home: "Home",
            about: "About",
            contact: "Contact",
            privacy: "Privacy",
            terms: "Terms",
            info: "Info",
        },
        humanizerForm: {
            humanizerTab: "Humanizer",
            emailTab: "Write Email",
            yourText: "Your Text",
            humanizerPlaceholder: "Humanize this text with perfect originality, natural flow, and human emotion while keeping the meaning the same...",
            style: "Style",
            selectStyle: "Select a style",
            styleOptions: {
                "Human Casual": "Human Casual",
                "Professional": "Professional",
                "Academic": "Academic",
                "Creative": "Creative",
                "Story-like": "Story-like",
                "Ultra Humanized": "Ultra Humanized",
                "SEO-friendly": "SEO-friendly",
                "Simple English": "Simple English",
                "Kid-friendly": "Kid-friendly",
                "Expert tone": "Expert tone",
            },
            length: "Length",
            lengthOptions: {
                shorter: "Shorter",
                same: "Same",
                longer: "Longer",
            },
            creativity: "Creativity",
            tone: "Tone",
            extraFeatures: "Extra Features",
            extraFeaturesOptions: {
                removeAITone: "Remove AI Tone",
                creativeEnhancement: "Creative Enhancement",
                simplifyComplexText: "Simplify Complex Text",
                professionalRewrite: "Professional Rewrite",
                seoRewrite: "SEO Rewrite",
                grammarCheck: "Grammar Check",
                toneAdjustment: "Tone Adjustment",
                sentenceBySentence: "Sentence-by-sentence Rewrite",
                paraphrasedVersions: "Paraphrased Versions",
                multipleVariations: "Multiple Variations",
            },
            humanizing: "Humanizing...",
            humanizeText: "Humanize Text",
            email: {
                topic: "Topic",
                topicPlaceholder: "e.g., Follow-up on our meeting",
                recipient: "Recipient",
                recipientPlaceholder: "e.g., A potential client",
                selectTone: "Select a tone",
                toneOptions: {
                    Professional: "Professional",
                    Casual: "Casual",
                    Friendly: "Friendly",
                    Formal: "Formal",
                },
                writing: "Writing...",
                writeEmail: "Write Email",
            },
            output: {
                title: "Output",
                description: "Your generated text will appear here.",
                tabs: {
                    humanized: "Humanized",
                    simplified: "Simplified",
                    professional: "Professional",
                },
                placeholder: {
                    humanizer: "Your generated text will appear here once you humanize your input.",
                    email: "Your generated email will appear here once you provide the details.",
                },
            },
            copied: "Copied to clipboard!",
        },
        about: {
            title: "About AI Humanizer Pro",
            subtitle: "Your trusted partner for creating natural, human-like content with guaranteed originality and clarity.",
            missionTitle: "Our Mission: Human-Like Text Generation",
            missionText: "To help you rewrite AI content that is natural, authentic, and has a human writing style to bypass AI detection.",
            achieveTitle: "Achieve Undetectable, Human-Style Writing",
            features: [
                'Humanize AI-generated text to sound natural.',
                'Rewrite AI content with a human writing style.',
                'Remove AI tone and robotic phrasing for natural language.',
                'Bypass AI detection with our undetectable writing tool.',
                'Improve writing clarity and adopt a personalized tone.',
                'Use our human writing generator for authentic content.',
                'Get help from a human editing assistant.',
                'Convert AI text to human writing instantly.',
            ],
            whatWeDoTitle: "What Our AI Rewriter Does",
            whatWeDo: [
                { title: 'AI Humanizer Tool', description: 'Our humanizer tool converts AI-generated text into writing with authentic, conversational writing and real human writing patterns.' },
                { title: 'AI Text Rewriter', description: 'Our AI paraphraser detects copied patterns and structure similarity to produce a natural language rewrite.' },
                { title: 'Human-Style Writing Converter', description: 'Produces human, professional, academic, or simplified rewrites with improved readability.' },
                { title: 'SEO Rewriter', description: 'Optimizes content for search engines without losing meaning, using our text rewriter.' },
            ],
            whyWeExistTitle: "Why We Built This Human Writing Generator",
            whyWeExistSubtitle: "We created a solution to make AI text human—instantly. Our tool is for anyone struggling with:",
            whyWeExistItems: [
                'AI detection tools flagging content.',
                'Robotic AI tone that lacks emotional language.',
                'Overly perfect grammar and repetitive patterns.',
                'Academic or professional originality requirements.',
                'Content that needs a conversational, human expression.',
            ],
            visionTitle: "Our Vision for the Future",
            visionText: "To build the most reliable, secure, and advanced AI humanizer and originality platform trusted worldwide for natural language rewrites and content refinement.",
        },
        contact: {
            title: "Get in Touch",
            subtitle: "We’re here to help! If you have questions, feedback, or inquiries, feel free to reach out.",
            emailSupportTitle: "Email Support",
            emailSupportDesc: "For any support questions, please email us. We respond within 24-48 hours.",
            email: "support@all2ool.com",
            websiteTitle: "Official Website",
            websiteDesc: "Visit our main hub for more tools and information.",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "What can we help you with?",
            contactPoints: [
                { text: "Technical issues" },
                { text: "Feature requests" },
                { text: "Partnerships & collaborations" },
                { text: "Feedback & suggestions" },
            ],
            feedbackTitle: "We Value Your Feedback",
            feedbackDesc: "Your experience matters to us. If you have ideas, recommendations, or want new features — we’d love to hear from you.",
        },
        info: {
            title: "Turn AI text into natural human writing in one click.",
            subtitle: "No prompts, no complex configurations. Just paste your content from AI writers like ChatGPT or Gemini, click, and get human-like text instantly.",
            comparisonTitle: "AI Humanizer vs. Other AI Writers",
            comparisonHeaders: ["Feature", "AI Humanizer Pro", "Standard AI Writers"],
            comparisonPoints: [
                { feature: "Ease of Use", humanizer: "One-click human writing generator", chatGPT: "Requires prompt engineering" },
                { feature: "Writing Style", humanizer: "Adds human expression and natural tone", chatGPT: "Structured sentences, predictable patterns" },
                { feature: "AI Detection Bypass", humanizer: "Specifically designed as an anti-ai detector tool", chatGPT: "Often flagged as AI-generated" },
                { feature: "Account Needed", humanizer: "Free AI humanizer tool, no account needed", chatGPT: "Requires a user account" },
            ],
            faqTitle: "Frequently Asked Questions",
            faqs: [
                { question: "How to humanize AI text?", answer: "Simply paste your robotic AI text into our tool, select your desired style (like 'Ultra Humanized'), and click the button. Our AI text humanizer will rewrite the content to sound natural and authentic." },
                { question: "What is the best AI text humanizer online?", answer: "The best AI text humanizer is one that improves readability, adds human expression, and can rewrite text to avoid AI detection. Our tool is designed to do all three, making it a top choice." },
                { question: "Can this tool help me bypass AI detectors?", answer: "Yes. Our anti-AI detector text rewriter is specifically designed to convert AI text to human writing, using patterns that are less likely to be flagged by common AI detectors." },
                { question: "How do I make AI writing sound human?", answer: "You can use a specialized AI text rewriting tool like this one. It refines and rewrites AI-generated content to improve flow and tone, adding a more personalized and conversational feel that is common in human writing." }
            ]
        },
        privacy: {
            title: "Privacy Policy",
            subtitle: "Your privacy is our priority.",
            lastUpdated: "Last Updated",
            sections: [
                { title: "Information We Collect", points: ["Text submitted for humanization or plagiarism checking.", "Basic usage data like device information and browser type.", "Optional information if you contact us (name, email).", "⚠️ We do NOT store or save your content permanently."] },
                { title: "How We Use Your Information", points: ["To provide and improve our AI services.", "To enhance user experience and prevent abuse.", "To respond to support requests.", "We never sell your data."] },
                { title: "Text & Document Processing", points: ["Your text is processed temporarily for the task.", "It is not stored permanently or shared with third parties.", "Content is automatically deleted after task completion."] },
                { title: "Cookies", points: ["We use essential cookies for website functions.", "Analytics cookies help us improve the user experience.", "You may disable cookies in your browser anytime."] },
                { title: "Third-Party Services", points: ["We may use Google Analytics, Firebase hosting, and payment gateways.", "These services collect their own data under their respective privacy policies."] },
                { title: "Your Rights", points: ["You can request data deletion or ask what data we hold.", "You may opt out of analytics.", "Contact us at support@all2ool.com for any requests."] }
            ],
            policyChangesTitle: "Policy Changes",
            policyChangesDesc: "We may update this Privacy Policy occasionally. Continued use of our platform indicates acceptance of any changes.",
        },
        terms: {
            title: "Terms & Conditions",
            subtitle: "Welcome to AI Humanizer Pro. By using our website or tools, you agree to these terms.",
            termsSections: [
                { title: "Use of Our Service", content: "You agree to use our platform responsibly and not for illegal activities, academic misconduct, or system abuse. Our tools are for writing improvement and educational purposes." },
                { title: "Accuracy Disclaimer", content: "While our AI tools strive for accuracy, no tool is 100% perfect. Results should be used as guidance, not absolute authority. You are responsible for verifying your final output." },
                { title: "Intellectual Property", content: "All features, content, design, and code belong to AI Humanizer Pro. Users may not copy, modify, or redistribute without permission." },
                { title: "Limitations of Liability", content: "We are not responsible for misuse of services, losses from inaccurate results, or academic/professional consequences from tool usage." },
                { title: "Subscription & Billing", content: "If you use premium plans, payments are recurring unless canceled. Refunds follow platform policy. Misuse may result in account termination." },
                { title: "Changes to Terms", content: "We may update these terms anytime. Using the site after updates means you accept the new terms." }
            ],
            contactTitle: "Contact",
            contactDesc: "For questions or concerns, email:",
            contactEmail: "support@all2ool.com",
        }
    },
    es: {
        nav: {
            home: "Inicio",
            about: "Acerca de",
            contact: "Contacto",
            privacy: "Privacidad",
            terms: "Términos",
            info: "Información",
        },
        humanizerForm: {
            humanizerTab: "Humanizador",
            emailTab: "Escribir Correo",
            yourText: "Tu Texto",
            humanizerPlaceholder: "Humaniza este texto con perfecta originalidad, flujo natural y emoción humana manteniendo el mismo significado...",
            style: "Estilo",
            selectStyle: "Selecciona un estilo",
            styleOptions: {
                "Human Casual": "Humano Casual",
                "Professional": "Profesional",
                "Academic": "Académico",
                "Creative": "Creativo",
                "Story-like": "Como un cuento",
                "Ultra Humanized": "Ultra Humanizado",
                "SEO-friendly": "Amigable para SEO",
                "Simple English": "Inglés Simple",
                "Kid-friendly": "Apto para niños",
                "Expert tone": "Tono experto",
            },
            length: "Longitud",
            lengthOptions: {
                shorter: "Más corto",
                same: "Igual",
                longer: "Más largo",
            },
            creativity: "Creatividad",
            tone: "Tono",
            extraFeatures: "Funciones Adicionales",
            extraFeaturesOptions: {
                removeAITone: "Eliminar Tono de IA",
                creativeEnhancement: "Mejora Creativa",
                simplifyComplexText: "Simplificar Texto Complejo",
                professionalRewrite: "Reescritura Profesional",
                seoRewrite: "Reescritura SEO",
                grammarCheck: "Revisión Gramatical",
                toneAdjustment: "Ajuste de Tono",
                sentenceBySentence: "Reescritura oración por oración",
                paraphrasedVersions: "Versiones Parafraseadas",
                multipleVariations: "Múltiples Variaciones",
            },
            humanizing: "Humanizando...",
            humanizeText: "Humanizar Texto",
            email: {
                topic: "Tema",
                topicPlaceholder: "Ej: Seguimiento de nuestra reunión",
                recipient: "Destinatario",
                recipientPlaceholder: "Ej: Un cliente potencial",
                selectTone: "Selecciona un tono",
                toneOptions: {
                    Professional: "Profesional",
                    Casual: "Casual",
                    Friendly: "Amigable",
                    Formal: "Formal",
                },
                writing: "Escribiendo...",
                writeEmail: "Escribir Correo",
            },
            output: {
                title: "Resultado",
                description: "Tu texto generado aparecerá aquí.",
                tabs: {
                    humanized: "Humanizado",
                    simplified: "Simplificado",
                    professional: "Profesional",
                },
                placeholder: {
                    humanizer: "Tu texto generado aparecerá aquí una vez que humanices tu entrada.",
                    email: "Tu correo generado aparecerá aquí una vez que proporciones los detalles.",
                },
            },
            copied: "¡Copiado al portapapeles!",
        },
        about: {
            title: "Acerca de AI Humanizer Pro",
            subtitle: "Su socio de confianza para crear contenido natural y similar al humano con originalidad y claridad garantizadas.",
            missionTitle: "Nuestra Misión",
            missionText: "Ayudarle a escribir contenido que sea natural, humano y 100% original.",
            achieveTitle: "Lo que le ayudamos a lograr",
            features: [
                'Humanizar texto generado por IA',
                'Reescribir contenido en un lenguaje humano natural',
                'Eliminar patrones de escritura de IA',
                'Aumentar la originalidad',
                'Mejorar la claridad y el tono',
                'Pasar las herramientas de detección de IA',
                'Proporcionar verificaciones de plagio y originalidad',
                'Ofrecer reescrituras profesionales, simplificadas y creativas',
            ],
            whatWeDoTitle: "Lo que hacemos",
            whatWeDo: [
                { title: 'Herramienta Humanizadora de IA', description: 'Convierte el texto generado por IA en una escritura que suena humana con un flujo y variaciones naturales.' },
                { title: 'Verificador de Plagio de IA', description: 'Detecta patrones copiados, parafraseo, similitud de estructura y problemas de originalidad.' },
                { title: 'Motor de Reescritura y Parafraseo', description: 'Produce reescrituras humanas, profesionales, académicas o simplificadas.' },
                { title: 'Reescritor de SEO', description: 'Optimiza el contenido para los motores de búsqueda sin perder el significado.' },
            ],
            whyWeExistTitle: "Por qué existimos",
            whyWeExistSubtitle: "Creamos una solución que hace que la escritura sea más fácil, más humana y más natural, al instante. Resolvemos problemas comunes como:",
            whyWeExistItems: [
                'Herramientas de detección de IA',
                'Tono robótico de IA',
                'Gramática demasiado perfecta',
                'Patrones repetitivos',
                'Requisitos de originalidad académica o profesional',
            ],
            visionTitle: "Nuestra Visión",
            visionText: "Construir la plataforma de humanización y originalidad más confiable, segura y avanzada en la que se confíe en todo el mundo.",
        },
        contact: {
            title: "Ponerse en Contacto",
            subtitle: "¡Estamos aquí para ayudar! Si tiene preguntas, comentarios o consultas, no dude en comunicarse.",
            emailSupportTitle: "Soporte por Correo Electrónico",
            emailSupportDesc: "Para cualquier pregunta de soporte, envíenos un correo electrónico. Respondemos en 24-48 horas.",
            email: "support@all2ool.com",
            websiteTitle: "Sitio Web Oficial",
            websiteDesc: "Visite nuestro centro principal para obtener más herramientas e información.",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "¿En qué podemos ayudarle?",
            contactPoints: [
                { text: "Problemas técnicos" },
                { text: "Solicitudes de funciones" },
                { text: "Asociaciones y colaboraciones" },
                { text: "Comentarios y sugerencias" },
            ],
            feedbackTitle: "Valoramos sus Comentarios",
            feedbackDesc: "Su experiencia nos importa. Si tiene ideas, recomendaciones o desea nuevas funciones, nos encantaría saber de usted.",
        },
        info: {
            title: "Convierta el texto de IA en escritura humana natural con un solo clic.",
            subtitle: "Sin indicaciones, sin cuentas de ChatGPT, sin complejidad. Simplemente pegue, haga clic y obtenga contenido de estilo humano al instante.",
            comparisonTitle: "AI Humanizer frente a Otros Escritores de IA",
            comparisonHeaders: ["Característica", "AI Humanizer Pro", "Escritores de IA Estándar"],
            comparisonPoints: [
                { feature: "Facilidad de Uso", humanizer: "Conversión con un solo clic", chatGPT: "Requiere ingeniería de prompts" },
                { feature: "Estilo de Escritura", humanizer: "Añade imperfecciones humanas y flujo natural", chatGPT: "Frases estructuradas, patrones predecibles" },
                { feature: "Detección de IA", humanizer: "Diseñado específicamente para eludir los detectores", chatGPT: "Aún puede ser marcado como generado por IA" },
                { feature: "Cuenta Necesaria", humanizer: "No se requiere cuenta", chatGPT: "Requiere una cuenta de usuario" },
            ],
            faqTitle: "Preguntas Frecuentes",
            faqs: [
                { question: "¿Por qué debería usar esto en lugar de ChatGPT?", answer: "ChatGPT es poderoso, pero crea texto que todavía suena como IA. Nuestro humanizador está entrenado específicamente para reescribir texto con variaciones humanas naturales, flujo emocional y aleatoriedad de oraciones, lo que lo hace indetectable para los detectores de IA." },
                { question: "¿Puede ChatGPT hacer lo mismo?", answer: "No sin indicaciones avanzadas, intentos repetidos y resultados ajustados. Nuestra herramienta lo hace al instante." },
                { question: "¿El humanizador cambia el significado?", answer: "No. Reescribe su texto claramente manteniendo intacto su mensaje original." },
                { question: "¿Pasará las herramientas de detección de IA?", answer: "Sí, está diseñado específicamente para hacer que el texto parezca escrito por un humano, aumentando las posibilidades de pasar los sistemas de detección." }
            ]
        },
        privacy: {
            title: "Política de Privacidad",
            subtitle: "Su privacidad es nuestra prioridad.",
            lastUpdated: "Última Actualización",
            sections: [
                { title: "Información que Recopilamos", points: ["Texto enviado para humanización o verificación de plagio.", "Datos de uso básicos como información del dispositivo y tipo de navegador.", "Información opcional si nos contacta (nombre, correo electrónico).", "⚠️ NO almacenamos ni guardamos su contenido de forma permanente."] },
                { title: "Cómo Usamos su Información", points: ["Para proporcionar y mejorar nuestros servicios de IA.", "Para mejorar la experiencia del usuario y prevenir abusos.", "Para responder a solicitudes de soporte.", "Nunca vendemos sus datos."] },
                { title: "Procesamiento de Textos y Documentos", points: ["Su texto se procesa temporalmente para la tarea.", "No se almacena de forma permanente ni se comparte con terceros.", "El contenido se elimina automáticamente después de completar la tarea."] },
                { title: "Cookies", points: ["Utilizamos cookies esenciales para las funciones del sitio web.", "Las cookies de análisis nos ayudan a mejorar la experiencia del usuario.", "Puede deshabilitar las cookies en su navegador en cualquier momento."] },
                { title: "Servicios de Terceros", points: ["Podemos usar Google Analytics, alojamiento de Firebase y pasarelas de pago.", "Estos servicios recopilan sus propios datos bajo sus respectivas políticas de privacidad."] },
                { title: "Sus Derechos", points: ["Puede solicitar la eliminación de datos o preguntar qué datos tenemos.", "Puede optar por no participar en los análisis.", "Contáctenos en support@all2ool.com para cualquier solicitud."] }
            ],
            policyChangesTitle: "Cambios en la Política",
            policyChangesDesc: "Podemos actualizar esta Política de Privacidad ocasionalmente. El uso continuado de nuestra plataforma indica la aceptación de cualquier cambio.",
        },
        terms: {
            title: "Términos y Condiciones",
            subtitle: "Bienvenido a AI Humanizer Pro. Al usar nuestro sitio web o herramientas, usted acepta estos términos.",
            termsSections: [
                { title: "Uso de Nuestro Servicio", content: "Usted acepta usar nuestra plataforma de manera responsable y no para actividades ilegales, mala conducta académica o abuso del sistema. Nuestras herramientas son para la mejora de la escritura y fines educativos." },
                { title: "Descargo de Responsabilidad de Precisión", content: "Si bien nuestras herramientas de IA se esfuerzan por ser precisas, ninguna herramienta es 100% perfecta. Los resultados deben usarse como guía, no como autoridad absoluta. Usted es responsable de verificar su resultado final." },
                { title: "Propiedad Intelectual", content: "Todas las características, contenido, diseño y código pertenecen a AI Humanizer Pro. Los usuarios no pueden copiar, modificar o redistribuir sin permiso." },
                { title: "Limitaciones de Responsabilidad", content: "No somos responsables del mal uso de los servicios, pérdidas por resultados inexactos o consecuencias académicas/profesionales por el uso de la herramienta." },
                { title: "Suscripción y Facturación", content: "Si utiliza planes premium, los pagos son recurrentes a menos que se cancelen. Los reembolsos siguen la política de la plataforma. El mal uso puede resultar en la terminación de la cuenta." },
                { title: "Cambios en los Términos", content: "Podemos actualizar estos términos en cualquier momento. El uso del sitio después de las actualizaciones significa que acepta los nuevos términos." }
            ],
            contactTitle: "Contacto",
            contactDesc: "Para preguntas o inquietudes, envíe un correo electrónico a:",
            contactEmail: "support@all2ool.com",
        }
    },
    fr: {
        nav: {
            home: "Accueil",
            about: "À propos",
            contact: "Contact",
            privacy: "Confidentialité",
            terms: "Termes",
            info: "Infos",
        },
        humanizerForm: {
            humanizerTab: "Humaniseur",
            emailTab: "Écrire un e-mail",
            yourText: "Votre Texte",
            humanizerPlaceholder: "Humanisez ce texte avec une originalité parfaite, un flux naturel et une émotion humaine tout en gardant le même sens...",
            style: "Style",
            selectStyle: "Sélectionnez un style",
            styleOptions: {
                "Human Casual": "Humain décontracté",
                "Professional": "Professionnel",
                "Academic": "Académique",
                "Creative": "Créatif",
                "Story-like": "Comme une histoire",
                "Ultra Humanized": "Ultra Humanisé",
                "SEO-friendly": "Adapté au SEO",
                "Simple English": "Anglais simple",
                "Kid-friendly": "Adapté aux enfants",
                "Expert tone": "Ton d'expert",
            },
            length: "Longueur",
            lengthOptions: {
                shorter: "Plus court",
                same: "Identique",
                longer: "Plus long",
            },
            creativity: "Créativité",
            tone: "Ton",
            extraFeatures: "Fonctionnalités supplémentaires",
            extraFeaturesOptions: {
                removeAITone: "Supprimer le ton de l'IA",
                creativeEnhancement: "Amélioration créative",
                simplifyComplexText: "Simplifier le texte complexe",
                professionalRewrite: "Réécriture professionnelle",
                seoRewrite: "Réécriture SEO",
                grammarCheck: "Vérification grammaticale",
                toneAdjustment: "Ajustement du ton",
                sentenceBySentence: "Réécriture phrase par phrase",
                paraphrasedVersions: "Versions paraphrasées",
                multipleVariations: "Variations multiples",
            },
            humanizing: "Humanisation...",
            humanizeText: "Humaniser le texte",
            email: {
                topic: "Sujet",
                topicPlaceholder: "Ex: Suivi de notre réunion",
                recipient: "Destinataire",
                recipientPlaceholder: "Ex: Un client potentiel",
                selectTone: "Sélectionnez un ton",
                toneOptions: {
                    Professional: "Professionnel",
                    Casual: "Décontracté",
                    Friendly: "Amical",
                    Formal: "Formel",
                },
                writing: "Rédaction...",
                writeEmail: "Écrire un e-mail",
            },
            output: {
                title: "Sortie",
                description: "Votre texte généré apparaîtra ici.",
                tabs: {
                    humanized: "Humanisé",
                    simplified: "Simplifié",
                    professional: "Professionnel",
                },
                placeholder: {
                    humanizer: "Votre texte généré apparaîtra ici une fois que vous aurez humanisé votre saisie.",
                    email: "Votre e-mail généré apparaîtra ici une fois que vous aurez fourni les détails.",
                },
            },
            copied: "Copié dans le presse-papiers !",
        },
        about: {
            title: "À propos de AI Humanizer Pro",
            subtitle: "Votre partenaire de confiance pour créer un contenu naturel et humain avec une originalité et une clarté garanties.",
            missionTitle: "Notre Mission",
            missionText: "Vous aider à rédiger un contenu naturel, humain et 100% original.",
            achieveTitle: "Ce que nous vous aidons à accomplir",
            features: [
                'Humaniser le texte généré par l\'IA',
                'Réécrire le contenu dans un langage humain naturel',
                'Supprimer les modèles d\'écriture de l\'IA',
                'Augmenter l\'originalité',
                'Améliorer la clarté et le ton',
                'Passer les outils de détection de l\'IA',
                'Fournir des vérifications de plagiat et d\'originalité',
                'Proposer des réécritures professionnelles, simplifiées et créatives',
            ],
            whatWeDoTitle: "Ce que nous faisons",
            whatWeDo: [
                { title: 'Outil Humaniseur d\'IA', description: 'Convertit le texte généré par l\'IA en une écriture à consonance humaine avec un flux et des variations naturels.' },
                { title: 'Vérificateur de Plagiat IA', description: 'Détecte les modèles copiés, la paraphrase, la similarité de structure et les problèmes d\'originalité.' },
                { title: 'Moteur de Réécriture et de Paraphrase', description: 'Produit des réécritures humaines, professionnelles, académiques ou simplifiées.' },
                { title: 'Réécrivain SEO', description: 'Optimise le contenu pour les moteurs de recherche sans en perdre le sens.' },
            ],
            whyWeExistTitle: "Pourquoi nous existons",
            whyWeExistSubtitle: "Nous avons créé une solution qui rend l\'écriture plus facile, plus humaine et plus naturelle, instantanément. Nous résolvons des difficultés courantes comme :",
            whyWeExistItems: [
                'Outils de détection de l\'IA',
                'Tonalité robotique de l\'IA',
                'Grammaire trop parfaite',
                'Modèles répétitifs',
                'Exigences d\'originalité académique ou professionnelle',
            ],
            visionTitle: "Notre Vision",
            visionText: "Construire la plateforme d\'humanisation et d\'originalité la plus fiable, sécurisée et avancée au monde.",
        },
        contact: {
            title: "Nous Contacter",
            subtitle: "Nous sommes là pour vous aider ! Si vous avez des questions, des commentaires ou des demandes, n\'hésitez pas à nous contacter.",
            emailSupportTitle: "Support par Email",
            emailSupportDesc: "Pour toute question de support, veuillez nous envoyer un email. Nous répondons dans les 24-48 heures.",
            email: "support@all2ool.com",
            websiteTitle: "Site Web Officiel",
            websiteDesc: "Visitez notre hub principal pour plus d\'outils et d\'informations.",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "En quoi pouvons-nous vous aider ?",
            contactPoints: [
                { text: "Problèmes techniques" },
                { text: "Demandes de fonctionnalités" },
                { text: "Partenariats et collaborations" },
                { text: "Commentaires et suggestions" },
            ],
            feedbackTitle: "Nous apprécions vos commentaires",
            feedbackDesc: "Votre expérience compte pour nous. Si vous avez des idées, des recommandations ou si vous souhaitez de nouvelles fonctionnalités, nous serions ravis de vous entendre.",
        },
        info: {
            title: "Transformez le texte de l\'IA en écriture humaine naturelle en un clic.",
            subtitle: "Pas de prompts, pas de comptes ChatGPT, pas de complexité. Il suffit de coller, de cliquer et d\'obtenir instantanément un contenu de style humain.",
            comparisonTitle: "AI Humanizer vs. Autres Écrivains IA",
            comparisonHeaders: ["Fonctionnalité", "AI Humanizer Pro", "Écrivains IA Standards"],
            comparisonPoints: [
                { feature: "Facilité d'utilisation", humanizer: "Conversion en un clic", chatGPT: "Nécessite une ingénierie de prompt" },
                { feature: "Style d'écriture", humanizer: "Ajoute des imperfections humaines et un flux naturel", chatGPT: "Phrases structurées, modèles prévisibles" },
                { feature: "Détection de l'IA", humanizer: "Spécialement conçu pour contourner les détecteurs", chatGPT: "Peut toujours être signalé comme généré par l'IA" },
                { feature: "Compte requis", humanizer: "Aucun compte requis", chatGPT: "Nécessite un compte utilisateur" },
            ],
            faqTitle: "Questions Fréquemment Posées",
            faqs: [
                { question: "Pourquoi devrais-je utiliser ceci au lieu de ChatGPT ?", answer: "ChatGPT est puissant, mais il crée un texte qui sonne toujours comme de l'IA. Notre humaniseur est spécialement formé pour réécrire le texte avec des variations humaines naturelles, un flux émotionnel et une structure de phrase aléatoire, le rendant indétectable par les détecteurs d'IA." },
                { question: "ChatGPT peut-il faire la same chose ?", answer: "Pas sans des prompts avancés, des tentatives répétées et des résultats affinés. Notre outil le fait instantanément." },
                { question: "L'humaniseur change-t-il le sens ?", answer: "Non. Il réécrit votre texte clairement tout en gardant votre message original intact." },
                { question: "Passera-t-il les outils de détection d'IA ?", answer: "Oui, il est spécialement conçu pour que le texte ait l'air d'avoir été écrit par un humain, ce qui augmente les chances de passer les systèmes de détection." }
            ]
        },
        privacy: {
            title: "Politique de Confidentialité",
            subtitle: "Votre vie privée est notre priorité.",
            lastUpdated: "Dernière Mise à Jour",
            sections: [
                { title: "Informations que nous collectons", points: ["Texte soumis pour humanisation ou vérification de plagiat.", "Données d'utilisation de base comme les informations sur l'appareil et le type de navigateur.", "Informations facultatives if vous nous contactez (nom, email).", "⚠️ Nous ne stockons PAS et ne sauvegardons PAS votre contenu de manière permanente."] },
                { title: "Comment nous utilisons vos informations", points: ["Pour fournir et améliorer nos services d'IA.", "Pour améliorer l'expérience utilisateur et prévenir les abus.", "Pour répondre aux demandes de support.", "Nous ne vendons jamais vos données."] },
                { title: "Traitement des textes et documents", points: ["Votre texte est traité temporairement pour la tâche.", "Il n'est pas stocké de manière permanente ni partagé avec des tiers.", "Le contenu est automatiquement supprimé après l'achèvement de la tâche."] },
                { title: "Cookies", points: ["Nous utilisons des cookies essentiels pour les fonctions du site web.", "Les cookies analytiques nous aident à améliorer l'expérience utilisateur.", "Vous pouvez désactiver les cookies dans votre navigateur à tout moment."] },
                { title: "Services de Tiers", points: ["Nous pouvons utiliser Google Analytics, l'hébergement Firebase et des passerelles de paiement.", "Ces services collectent leurs propres données conformément à leurs politiques de confidentialité respectives."] },
                { title: "Vos Droits", points: ["Vous pouvez demander la suppression de données ou demander quelles données nous détenons.", "Vous pouvez vous désinscrire de l'analyse.", "Contactez-nous à support@all2ool.com pour toute demande."] }
            ],
            policyChangesTitle: "Modifications de la Politique",
            policyChangesDesc: "Nous pouvons mettre à jour cette politique de confidentialité de temps à autre. L'utilisation continue de notre plateforme indique l'acceptation de tout changement.",
        },
        terms: {
            title: "Termes et Conditions",
            subtitle: "Bienvenue sur AI Humanizer Pro. En utilisant notre site web ou nos outils, vous acceptez ces termes.",
            termsSections: [
                { title: "Utilisation de Notre Service", content: "Vous acceptez d'utiliser notre plateforme de manière responsable et non pour des activités illégales, une inconduite académique ou un abus du système. Nos outils sont destinés à l'amélioration de l'écriture et à des fins éducatives." },
                { title: "Avis de non-responsabilité concernant l'exactitude", content: "Bien que nos outils d'IA s'efforcent d'être précis, aucun outil n'est parfait à 100%. Les résultats doivent être utilisés comme guide, et non comme autorité absolue. Vous êtes responsable de la vérification de votre production finale." },
                { title: "Propriété Intellectuelle", content: "Toutes les fonctionnalités, le contenu, la conception et le code appartiennent à AI Humanizer Pro. Les utilisateurs ne peuvent pas copier, modifier ou redistribuer sans permission." },
                { title: "Limitations de Responsabilité", content: "Nous ne sommes pas responsables de la mauvaise utilisation des services, des pertes dues à des résultats inexacts ou des conséquences académiques/professionnelles de l'utilisation de l'outil." },
                { title: "Abonnement et Facturation", content: "Si vous utilisez des plans premium, les paiements sont récurrents sauf annulation. Les remboursements suivent la politique de la plateforme. Une mauvaise utilisation peut entraîner la résiliation du compte." },
                { title: "Modifications des Conditions", content: "Nous pouvons mettre à jour ces conditions à tout moment. L'utilisation du site après les mises à jour signifie que vous acceptez les nouvelles conditions." }
            ],
            contactTitle: "Contact",
            contactDesc: "Pour toute question ou préoccupation, envoyez un e-mail à :",
            contactEmail: "support@all2ool.com",
        }
    },
    de: {
        nav: {
            home: "Startseite",
            about: "Über uns",
            contact: "Kontakt",
            privacy: "Datenschutz",
            terms: "AGB",
            info: "Info",
        },
        humanizerForm: {
            humanizerTab: "Humanizer",
            emailTab: "E-Mail schreiben",
            yourText: "Ihr Text",
            humanizerPlaceholder: "Humanisieren Sie diesen Text mit perfekter Originalität, natürlichem Fluss und menschlicher Emotion, während die Bedeutung erhalten bleibt...",
            style: "Stil",
            selectStyle: "Wählen Sie einen Stil",
            styleOptions: {
                "Human Casual": "Menschlich Lässig",
                "Professional": "Professionell",
                "Academic": "Akademisch",
                "Creative": "Kreativ",
                "Story-like": "Geschichtenartig",
                "Ultra Humanized": "Ultra Humanisiert",
                "SEO-friendly": "SEO-freundlich",
                "Simple English": "Einfaches Englisch",
                "Kid-friendly": "Kinderfreundlich",
                "Expert tone": "Experten-Ton",
            },
            length: "Länge",
            lengthOptions: {
                shorter: "Kürzer",
                same: "Gleich",
                longer: "Länger",
            },
            creativity: "Kreativität",
            tone: "Ton",
            extraFeatures: "Zusätzliche Funktionen",
            extraFeaturesOptions: {
                removeAITone: "KI-Ton entfernen",
                creativeEnhancement: "Kreative Verbesserung",
                simplifyComplexText: "Komplexen Text vereinfachen",
                professionalRewrite: "Professionelle Umschreibung",
                seoRewrite: "SEO-Umschreibung",
                grammarCheck: "Grammatikprüfung",
                toneAdjustment: "Tonanpassung",
                sentenceBySentence: "Satz-für-Satz-Umschreibung",
                paraphrasedVersions: "Paraphrasierte Versionen",
                multipleVariations: "Mehrere Variationen",
            },
            humanizing: "Humanisiere...",
            humanizeText: "Text humanisieren",
            email: {
                topic: "Betreff",
                topicPlaceholder: "z.B. Nachbereitung unseres Meetings",
                recipient: "Empfänger",
                recipientPlaceholder: "z.B. Ein potenzieller Kunde",
                selectTone: "Wählen Sie einen Ton",
                toneOptions: {
                    Professional: "Professionell",
                    Casual: "Locker",
                    Friendly: "Freundlich",
                    Formal: "Formell",
                },
                writing: "Schreibe...",
                writeEmail: "E-Mail schreiben",
            },
            output: {
                title: "Ausgabe",
                description: "Ihr generierter Text wird hier angezeigt.",
                tabs: {
                    humanized: "Humanisiert",
                    simplified: "Vereinfacht",
                    professional: "Professionell",
                },
                placeholder: {
                    humanizer: "Ihr generierter Text wird hier angezeigt, sobald Sie Ihre Eingabe humanisiert haben.",
                    email: "Ihre generierte E-Mail wird hier angezeigt, sobald Sie die Details angegeben haben.",
                },
            },
            copied: "In die Zwischenablage kopiert!",
        },
        about: {
            title: "Über AI Humanizer Pro",
            subtitle: "Ihr vertrauenswürdiger Partner für die Erstellung natürlicher, menschenähnlicher Inhalte mit garantierter Originalität und Klarheit.",
            missionTitle: "Unsere Mission",
            missionText: "Ihnen zu helfen, Inhalte zu schreiben, die natürlich, menschlich und zu 100 % originell sind.",
            achieveTitle: "Was wir Ihnen helfen zu erreichen",
            features: [
                'KI-generierten Text humanisieren',
                'Inhalte in natürliche menschliche Sprache umschreiben',
                'KI-Schreibmuster entfernen',
                'Originalität erhöhen',
                'Klarheit und Ton verbessern',
                'KI-Erkennungstools bestehen',
                'Plagiats- und Originalitätsprüfungen bereitstellen',
                'Professionelle, vereinfachte und kreative Umschreibungen anbieten',
            ],
            whatWeDoTitle: "Was wir tun",
            whatWeDo: [
                { title: 'KI-Humanisierer-Tool', description: 'Wandelt KI-generierten Text in menschenähnliches Schreiben mit natürlichem Fluss und Variationen um.' },
                { title: 'KI-Plagiatsprüfer', description: 'Erkennt kopierte Muster, Paraphrasierungen, Strukturähnlichkeiten und Originalitätsprobleme.' },
                { title: 'Umschreib- & Paraphrasierungs-Engine', description: 'Erstellt menschliche, professionelle, akademische oder vereinfachte Umschreibungen.' },
                { title: 'SEO-Umschreiber', description: 'Optimiert Inhalte für Suchmaschinen, ohne die Bedeutung zu verlieren.' },
            ],
            whyWeExistTitle: "Warum es uns gibt",
            whyWeExistSubtitle: "Wir haben eine Lösung geschaffen, die das Schreiben einfacher, menschlicher und natürlicher macht – sofort. Wir lösen häufige Probleme wie:",
            whyWeExistItems: [
                'KI-Erkennungstools',
                'Robotischer KI-Ton',
                'Übermäßig perfekte Grammatik',
                'Sich wiederholende Muster',
                'Akademische oder berufliche Originalitätsanforderungen',
            ],
            visionTitle: "Unsere Vision",
            visionText: "Die zuverlässigste, sicherste und fortschrittlichste Humanisierungs- und Originalitätsplattform zu bauen, der weltweit vertraut wird.",
        },
        contact: {
            title: "Kontakt aufnehmen",
            subtitle: "Wir sind hier, um zu helfen! Wenn Sie Fragen, Feedback oder Anfragen haben, zögern Sie nicht, uns zu kontaktieren.",
            emailSupportTitle: "E-Mail-Support",
            emailSupportDesc: "Bei Support-Fragen senden Sie uns bitte eine E-Mail. Wir antworten innerhalb von 24-48 Stunden.",
            email: "support@all2ool.com",
            websiteTitle: "Offizielle Website",
            websiteDesc: "Besuchen Sie unser Hauptportal für weitere Tools und Informationen.",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "Wobei können wir Ihnen helfen?",
            contactPoints: [
                { text: "Technische Probleme" },
                { text: "Funktionswünsche" },
                { text: "Partnerschaften & Kooperationen" },
                { text: "Feedback & Vorschläge" },
            ],
            feedbackTitle: "Wir schätzen Ihr Feedback",
            feedbackDesc: "Ihre Erfahrung ist uns wichtig. Wenn Sie Ideen, Empfehlungen oder Wünsche für neue Funktionen haben, würden wir uns freuen, von Ihnen zu hören.",
        },
        info: {
            title: "Verwandeln Sie KI-Text mit einem Klick in natürliches menschliches Schreiben.",
            subtitle: "Keine Prompts, keine ChatGPT-Konten, keine Komplexität. Einfach einfügen, klicken und sofort menschenähnliche Inhalte erhalten.",
            comparisonTitle: "AI Humanizer vs. Andere KI-Autoren",
            comparisonHeaders: ["Funktion", "AI Humanizer Pro", "Standard KI-Autoren"],
            comparisonPoints: [
                { feature: "Benutzerfreundlichkeit", humanizer: "Ein-Klick-Konvertierung", chatGPT: "Erfordert Prompt-Engineering" },
                { feature: "Schreibstil", humanizer: "Fügt menschliche Unvollkommenheiten und natürlichen Fluss hinzu", chatGPT: "Strukturierte Sätze, vorhersagbare Muster" },
                { feature: "KI-Erkennung", humanizer: "Speziell entwickelt, um Detektoren zu umgehen", chatGPT: "Kann immer noch als KI-generiert markiert werden" },
                { feature: "Konto erforderlich", humanizer: "Kein Konto erforderlich", chatGPT: "Erfordert ein Benutzerkonto" },
            ],
            faqTitle: "Häufig gestellte Fragen",
            faqs: [
                { question: "Warum sollte ich das anstelle von ChatGPT verwenden?", answer: "ChatGPT ist leistungsstark, aber es erzeugt Text, der immer noch nach KI klingt. Unser Humanisierer ist speziell darauf trainiert, Text mit natürlichen menschlichen Variationen, emotionalem Fluss und Satz-Zufälligkeit umzuschreiben – was ihn für KI-Detektoren unauffindbar macht." },
                { question: "Kann ChatGPT dasselbe tun?", answer: "Nicht ohne fortgeschrittene Prompts, wiederholte Versuche und fein abgestimmte Ergebnisse. Unser Tool macht es sofort." },
                { question: "Ändert der Humanisierer die Bedeutung?", answer: "Nein. Er schreibt Ihren Text klar um, während Ihre ursprüngliche Botschaft intakt bleibt." },
                { question: "Wird es KI-Erkennungstools bestehen?", answer: "Ja, es ist speziell dafür konzipiert, dass Text so aussieht, als wäre er von einem Menschen geschrieben worden, was die Chancen erhöht, Erkennungssysteme zu bestehen." }
            ]
        },
        privacy: {
            title: "Datenschutzrichtlinie",
            subtitle: "Ihre Privatsphäre ist unsere Priorität.",
            lastUpdated: "Zuletzt Aktualisiert",
            sections: [
                { title: "Informationen, die wir sammeln", points: ["Text, der zur Humanisierung oder Plagiatsprüfung eingereicht wird.", "Grundlegende Nutzungsdaten wie Geräteinformationen und Browsertyp.", "Optionale Informationen, wenn Sie uns kontaktieren (Name, E-Mail).", "⚠️ Wir speichern oder sichern Ihre Inhalte NICHT dauerhaft."] },
                { title: "Wie wir Ihre Informationen verwenden", points: ["Um unsere KI-Dienste bereitzustellen und zu verbessern.", "Um die Benutzererfahrung zu verbessern und Missbrauch zu verhindern.", "Um auf Support-Anfragen zu antworten.", "Wir verkaufen Ihre Daten niemals."] },
                { title: "Text- & Dokumentenverarbeitung", points: ["Ihr Text wird vorübergehend für die Aufgabe verarbeitet.", "Er wird nicht dauerhaft gespeichert oder an Dritte weitergegeben.", "Inhalte werden nach Abschluss der Aufgabe automatisch gelöscht."] },
                { title: "Cookies", points: ["Wir verwenden essentielle Cookies für Website-Funktionen.", "Analyse-Cookies helfen uns, die Benutzererfahrung zu verbessern.", "Sie können Cookies jederzeit in Ihrem Browser deaktivieren."] },
                { title: "Dienste von Drittanbietern", points: ["Wir können Google Analytics, Firebase-hosting und Zahlungs-Gateways verwenden.", "Diese Dienste sammeln ihre eigenen Daten gemäß ihren jeweiligen Datenschutzrichtlinien."] },
                { title: "Ihre Rechte", points: ["Sie können die Löschung von Daten beantragen oder fragen, welche Daten wir speichern.", "Sie können sich von der Analyse abmelden.", "Kontaktieren Sie uns unter support@all2ool.com für Anfragen."] }
            ],
            policyChangesTitle: "Änderungen der Richtlinie",
            policyChangesDesc: "Wir können diese Datenschutzrichtlinie gelegentlich aktualisieren. Die fortgesetzte Nutzung unserer Plattform gilt als Annahme aller Änderungen.",
        },
        terms: {
            title: "Allgemeine Geschäftsbedingungen",
            subtitle: "Willkommen bei AI Humanizer Pro. Durch die Nutzung unserer Website oder Tools stimmen Sie diesen Bedingungen zu.",
            termsSections: [
                { title: "Nutzung unseres Dienstes", content: "Sie erklären sich damit einverstanden, unsere Plattform verantwortungsvoll und nicht für illegale Aktivitäten, akademisches Fehlverhalten oder Systemmissbrauch zu nutzen. Unsere Tools dienen der Schreibverbesserung und zu Bildungszwecken." },
                { title: "Haftungsausschluss für die Genauigkeit", content: "Obwohl unsere KI-Tools nach Genauigkeit streben, ist kein Tool zu 100 % perfekt. Die Ergebnisse sollten als Leitfaden und nicht als absolute Autorität verwendet werden. Sie sind für die Überprüfung Ihrer endgültigen Ausgabe verantwortlich." },
                { title: "Geistiges Eigentum", content: "Alle Funktionen, Inhalte, Designs und Codes gehören AI Humanizer Pro. Benutzer dürfen ohne Genehmigung nicht kopieren, modifizieren oder weiterverbreiten." },
                { title: "Haftungsbeschränkungen", content: "Wir sind nicht verantwortlich für den Missbrauch unserer Dienste, Verluste durch ungenaue Ergebnisse oder akademische/berufliche Konsequenzen aus der Nutzung des Tools." },
                { title: "Abonnement & Abrechnung", content: "Wenn Sie Premium-Pläne nutzen, sind die Zahlungen wiederkehrend, sofern sie nicht gekündigt werden. Rückerstattungen folgen der Plattformrichtlinie. Missbrauch kann zur Kündigung des Kontos führen." },
                { title: "Änderungen der Bedingungen", content: "Wir können diese Bedingungen jederzeit aktualisieren. Die Nutzung der Website nach Aktualisierungen bedeutet, dass Sie die neuen Bedingungen akzeptieren." }
            ],
            contactTitle: "Kontakt",
            contactDesc: "Bei Fragen oder Bedenken senden Sie eine E-Mail an:",
            contactEmail: "support@all2ool.com",
        }
    },
    zh: {
        nav: {
            home: "首页",
            about: "关于",
            contact: "联系",
            privacy: "隐私",
            terms: "条款",
            info: "信息",
        },
        humanizerForm: {
            humanizerTab: "人性化工具",
            emailTab: "写邮件",
            yourText: "您的文本",
            humanizerPlaceholder: "以完美的原创性、自然的流程和人类情感来人性化这段文字，同时保持意思不变...",
            style: "风格",
            selectStyle: "选择一种风格",
            styleOptions: {
                "Human Casual": "人类休闲",
                "Professional": "专业的",
                "Academic": "学术的",
                "Creative": "有创造力的",
                "Story-like": "故事般的",
                "Ultra Humanized": "超人性化",
                "SEO-friendly": "SEO友好",
                "Simple English": "简单英语",
                "Kid-friendly": "儿童友好",
                "Expert tone": "专家口吻",
            },
            length: "长度",
            lengthOptions: {
                shorter: "更短",
                same: "相同",
                longer: "更长",
            },
            creativity: "创造力",
            tone: "语气",
            extraFeatures: "额外功能",
            extraFeaturesOptions: {
                removeAITone: "去除AI语气",
                creativeEnhancement: "创意增强",
                simplifyComplexText: "简化复杂文本",
                professionalRewrite: "专业改写",
                seoRewrite: "SEO改写",
                grammarCheck: "语法检查",
                toneAdjustment: "语气调整",
                sentenceBySentence: "逐句改写",
                paraphrasedVersions: "释义版本",
                multipleVariations: "多种变体",
            },
            humanizing: "正在人性化...",
            humanizeText: "人性化文本",
            email: {
                topic: "主题",
                topicPlaceholder: "例如：关于我们会议的后续",
                recipient: "收件人",
                recipientPlaceholder: "例如：潜在客户",
                selectTone: "选择一种语气",
                toneOptions: {
                    Professional: "专业的",
                    Casual: "休闲的",
                    Friendly: "友好的",
                    Formal: "正式的",
                },
                writing: "正在写作...",
                writeEmail: "写邮件",
            },
            output: {
                title: "输出",
                description: "您生成的文本将出现在这里。",
                tabs: {
                    humanized: "人性化",
                    simplified: "简化",
                    professional: "专业的",
                },
                placeholder: {
                    humanizer: "在您人性化输入后，您生成的文本将出现在这里。",
                    email: "在您提供详细信息后，您生成的电子邮件将出现在这里。",
                },
            },
            copied: "已复制到剪贴板！",
        },
        about: {
            title: "关于 AI Humanizer Pro",
            subtitle: "您值得信赖的合作伙伴，可创建自然、类人的内容，并保证原创性和清晰度。",
            missionTitle: "我们的使命",
            missionText: "帮助您编写自然、人性化且 100% 原创的内容。",
            achieveTitle: "我们帮助您实现什么",
            features: [
                '人性化 AI 生成的文本',
                '将内容重写为自然的人类语言',
                '去除 AI 写作模式',
                '提高原创性',
                '提高清晰度和语调',
                '通过 AI 检测工具',
                '提供抄袭和原创性检查',
                '提供专业、简化和创造性的重写',
            ],
            whatWeDoTitle: "我们做什么",
            whatWeDo: [
                { title: 'AI 人性化工具', description: '将 AI 生成的文本转换为具有自然流程和变化的人类化写作。' },
                { title: 'AI 抄袭检查器', description: '检测复制模式、释义、结构相似性和原创性问题。' },
                { title: '重写和释义引擎', description: '产出人类、专业、学术或简化的重写。' },
                { title: 'SEO 重写器', description: '在不丢失意义的情况下优化搜索引擎内容。' },
            ],
            whyWeExistTitle: "我们为何存在",
            whyWeExistSubtitle: "我们创建了一个解决方案，使写作变得更容易、更人性化、更自然——即时。我们解决常见的困扰，如：",
            whyWeExistItems: [
                'AI 检测工具',
                '机器人般的 AI 语调',
                '过于完美的语法',
                '重复的模式',
                '学术或专业原创性要求',
            ],
            visionTitle: "我们的愿景",
            visionText: "打造全球信赖的最可靠、最安全、最先进的人性化和原创性平台。",
        },
        contact: {
            title: "联系我们",
            subtitle: "我们随时为您提供帮助！如果您有任何问题、反馈或查询，请随时与我们联系。",
            emailSupportTitle: "邮件支持",
            emailSupportDesc: "如有任何支持问题，请发送电子邮件给我们。我们会在 24-48 小时内回复。",
            email: "support@all2ool.com",
            websiteTitle: "官方网站",
            websiteDesc: "访问我们的主中心以获取更多工具和信息。",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "我们能帮您什么？",
            contactPoints: [
                { text: "技术问题" },
                { text: "功能请求" },
                { text: "合作伙伴与协作" },
                { text: "反馈与建议" },
            ],
            feedbackTitle: "我们重视您的反馈",
            feedbackDesc: "您的体验对我们很重要。如果您有想法、建议或希望增加新功能，我们很乐意倾听。",
        },
        info: {
            title: "一键将 AI 文本转换为自然的人类写作。",
            subtitle: "无需提示，无需 ChatGPT 帐户，没有复杂性。只需粘贴、点击，即可立即获得人类风格的内容。",
            comparisonTitle: "AI Humanizer 与 其他AI写手",
            comparisonHeaders: ["功能", "AI Humanizer Pro", "标准AI写手"],
            comparisonPoints: [
                { feature: "易用性", humanizer: "一键转换", chatGPT: "需要提示工程" },
                { feature: "写作风格", humanizer: "增加人类的不完美和自然流畅感", chatGPT: "结构化句子，可预测模式" },
                { feature: "AI 检测", humanizer: "专门设计用于绕过检测器", chatGPT: "仍可能被标记为 AI 生成" },
                { feature: "需要帐户", humanizer: "无需帐户", chatGPT: "需要用户帐户" },
            ],
            faqTitle: "常见问题",
            faqs: [
                { question: "我为什么要使用这个而不是 ChatGPT？", answer: "ChatGPT 很强大，但它创建的文本听起来仍然像 AI。我们的`人性化工具`经过专门训练，可以用自然的人类变化、情感流动和句子随机性来重写文本，使其无法被 AI 检测器发现。" },
                { question: "ChatGPT 能做同样的事情吗？", answer: "没有高级提示、反复尝试和微调输出是不行的。我们的工具可以立即完成。" },
                { question: "人性化工具会改变意思吗？", answer: "不会。它会清晰地重写您的文本，同时保持您原始信息的完整性。" },
                { question: "它能通过 AI 检测工具吗？", answer: "是的，它专门设计用于使文本看起来像是由人类编写的，从而增加了通过检测系统的机会。" }
            ]
        },
        privacy: {
            title: "隐私政策",
            subtitle: "您的隐私是我们的首要任务。",
            lastUpdated: "最后更新",
            sections: [
                { title: "我们收集的信息", points: ["为进行人性化或抄袭检查而提交的文本。", "设备信息和浏览器类型等基本使用数据。", "如果您联系我们，可以选择提供的信息（姓名、电子邮件）。", "⚠️ 我们不会永久存储或保存您的内容。"] },
                { title: "我们如何使用您的信息", points: ["提供和改进我们的 AI 服务。", "增强用户体验并防止滥用。", "回应支持请求。", "我们绝不出售您的数据。"] },
                { title: "文本和文档处理", points: ["您的文本会为任务进行临时处理。", "它不会被永久存储或与第三方共享。", "任务完成后，内容会自动删除。"] },
                { title: "Cookies", points: ["我们使用必要的 cookie 来实现网站功能。", "分析 cookie 帮助我们改善用户体验。", "您可以随时在浏览器中禁用 cookie。"] },
                { title: "第三方服务", points: ["我们可能会使用 Google Analytics、Firebase 托管和支付网关。", "这些服务会根据其各自的隐私政策收集自己的数据。"] },
                { title: "您的权利", points: ["您可以请求删除数据或询问我们持有您的哪些数据。", "您可以选择退出分析。", "如有任何请求，请通过 support@all2ool.com 与我们联系。"] }
            ],
            policyChangesTitle: "政策变更",
            policyChangesDesc: "我们可能会偶尔更新本隐私政策。继续使用我们的平台即表示接受任何更改。",
        },
        terms: {
            title: "条款和条件",
            subtitle: "欢迎来到 AI Humanizer Pro。使用我们的网站或工具，即表示您同意这些条款。",
            termsSections: [
                { title: "我们服务的使用", content: "您同意负责任地使用我们的平台，不得用于非法活动、学术不端行为或系统滥用。我们的工具用于写作改进和教育目的。" },
                { title: "准确性免责声明", content: "虽然我们的 AI 工具力求准确，但没有工具是 100% 完美的。结果应用作指导，而非绝对权威。您有责任验证您的最终输出。" },
                { title: "知识产权", content: "所有功能、内容、设计和代码均属于 AI Humanizer Pro。未经许可，用户不得复制、修改或重新分发。" },
                { title: "责任限制", content: "我们不对服务滥用、因不准确结果造成的损失或因工具使用而产生的学术/专业后果负责。" },
                { title: "订阅和计费", content: "如果您使用高级计划，除非取消，否则付款是周期性的。退款遵循平台政策。滥用可能导致帐户终止。" },
                { title: "条款变更", content: "我们可能随时更新这些条款。更新后使用本网站即表示您接受新条款。" }
            ],
            contactTitle: "联系方式",
            contactDesc: "如有问题或疑虑，请发送电子邮件至：",
            contactEmail: "support@all2ool.com",
        }
    },
    hi: {
        nav: {
            home: "होम",
            about: "हमारे बारे में",
            contact: "संपर्क",
            privacy: "गोपनीयता",
            terms: "शर्तें",
            info: "जानकारी",
        },
        humanizerForm: {
            humanizerTab: "ह्यूमनाइज़र",
            emailTab: "ईमेल लिखें",
            yourText: "आपका टेक्स्ट",
            humanizerPlaceholder: "इस टेक्स्ट को उत्तम मौलिकता, प्राकृतिक प्रवाह और मानवीय भावनाओं के साथ मानवकृत करें, जबकि अर्थ वही बना रहे...",
            style: "शैली",
            selectStyle: "एक शैली चुनें",
            styleOptions: {
                "Human Casual": "मानव आरामदायक",
                "Professional": "पेशेवर",
                "Academic": "अकादमिक",
                "Creative": "रचनात्मक",
                "Story-like": "कहानी जैसा",
                "Ultra Humanized": "अल्ट्रा मानवकृत",
                "SEO-friendly": "एसईओ-अनुकूल",
                "Simple English": "सरल अंग्रेजी",
                "Kid-friendly": "बच्चों के अनुकूल",
                "Expert tone": "विशेषज्ञ टोन",
            },
            length: "लंबाई",
            lengthOptions: {
                shorter: "छोटा",
                same: "समान",
                longer: "लंबा",
            },
            creativity: "रचनात्मकता",
            tone: "टोन",
            extraFeatures: "अतिरिक्त सुविधाएँ",
            extraFeaturesOptions: {
                removeAITone: "एआई टोन हटाएं",
                creativeEnhancement: "रचनात्मक वृद्धि",
                simplifyComplexText: "जटिल पाठ को सरल बनाएं",
                professionalRewrite: "पेशेवर पुनर्लेखन",
                seoRewrite: "एसईओ पुनर्लेखन",
                grammarCheck: "व्याकरण जांच",
                toneAdjustment: "टोन समायोजन",
                sentenceBySentence: "वाक्य-दर-वाक्य पुनर्लेखन",
                paraphrasedVersions: "पुनर्निर्मित संस्करण",
                multipleVariations: "एकाधिक विविधताएं",
            },
            humanizing: "मानवकृत हो रहा है...",
            humanizeText: "टेक्स्ट को मानवकृत करें",
            email: {
                topic: "विषय",
                topicPlaceholder: "जैसे, हमारी बैठक पर अनुवर्ती",
                recipient: "प्राप्तकर्ता",
                recipientPlaceholder: "जैसे, एक संभावित ग्राहक",
                selectTone: "एक टोन चुनें",
                toneOptions: {
                    Professional: "पेशेवर",
                    Casual: "अनौपचारिक",
                    Friendly: "मिलनसार",
                    Formal: "औपचारिक",
                },
                writing: "लिख रहा है...",
                writeEmail: "ईमेल लिखें",
            },
            output: {
                title: "आउटपुट",
                description: "आपका उत्पन्न टेक्स्ट यहाँ दिखाई देगा।",
                tabs: {
                    humanized: "मानवकृत",
                    simplified: "सरलीकृत",
                    professional: "पेशेवर",
                },
                placeholder: {
                    humanizer: "आपके इनपुट को मानवकृत करने के बाद आपका उत्पन्न टेक्स्ट यहाँ दिखाई देगा।",
                    email: "विवरण प्रदान करने के बाद आपका उत्पन्न ईमेल यहाँ दिखाई देगा।",
                },
            },
            copied: "क्लिपबोर्ड पर कॉपी किया गया!",
        },
        about: {
            title: "एआई ह्यूमनाइज़र प्रो के बारे में",
            subtitle: "प्राकृतिक, मानव-जैसा सामग्री बनाने के लिए आपका विश्वसनीय साथी, मौलिकता और स्पष्टता की गारंटी के साथ।",
            missionTitle: "हमारा मिशन",
            missionText: "आपको ऐसी सामग्री लिखने में मदद करना जो प्राकृतिक, मानवीय और 100% मौलिक हो।",
            achieveTitle: "हम आपको क्या हासिल करने में मदद करते हैं",
            features: [
                'एआई-जनित पाठ को मानवकृत करें',
                'सामग्री को प्राकृतिक मानव भाषा में फिर से लिखें',
                'एआई लेखन पैटर्न हटाएं',
                'मौलिकता बढ़ाएं',
                'स्पष्टता और टोन में सुधार करें',
                'एआई डिटेक्शन टूल पास करें',
                'साहित्यिक चोरी और मौलिकता की जांच प्रदान करें',
                'पेशेवर, सरलीकृत और रचनात्मक पुनर्लेखन की पेशकश करें',
            ],
            whatWeDoTitle: "हम क्या करते हैं",
            whatWeDo: [
                { title: 'एआई ह्यूमनाइज़र टूल', description: 'एआई-जनित पाठ को प्राकृतिक प्रवाह और विविधताओं के साथ मानव-ध्वनि वाले लेखन में परिवर्तित करता है।' },
                { title: 'एआई साहित्यिक चोरी चेकर', description: 'कॉपी किए गए पैटर्न, पैराफ्रेशिंग, संरचना समानता और मौलिकता के मुद्दों का पता लगाता है।' },
                { title: 'पुनर्लेखन और पैराफ्रेशिंग इंजन', description: 'मानव, पेशेवर, अकादमिक, या सरलीकृत पुनर्लेखन का उत्पादन करता है।' },
                { title: 'एसईओ पुनर्लेखक', description: 'अर्थ खोए बिना खोज इंजन के लिए सामग्री का अनुकूलन करता है।' },
            ],
            whyWeExistTitle: "हम क्यों मौजूद हैं",
            whyWeExistSubtitle: "हमने एक ऐसा समाधान बनाया है जो लेखन को आसान, अधिक मानवीय और अधिक प्राकृतिक बनाता है - तुरंत। हम आम संघर्षों को हल करते हैं जैसे:",
            whyWeExistItems: [
                'एआई डिटेक्शन टूल',
                'रोबोटिक एआई टोन',
                'अत्यधिक उत्तम व्याकरण',
                'दोहराव वाले पैटर्न',
                'अकादमिक या पेशेवर मौलिकता की आवश्यकताएं',
            ],
            visionTitle: "हमारी दृष्टि",
            visionText: "दुनिया भर में विश्वसनीय, सबसे विश्वसनीय, सुरक्षित और उन्नत मानवीकरण और मौलिकता मंच का निर्माण करना।",
        },
        contact: {
            title: "संपर्क में रहें",
            subtitle: "हम यहाँ मदद करने के लिए हैं! यदि आपके कोई प्रश्न, प्रतिक्रिया, या पूछताछ हैं, तो बेझिझक संपर्क करें।",
            emailSupportTitle: "ईमेल समर्थन",
            emailSupportDesc: "किसी भी समर्थन प्रश्न के लिए, कृपया हमें ईमेल करें। हम 24-48 घंटों के भीतर जवाब देते हैं।",
            email: "support@all2ool.com",
            websiteTitle: "आधिकारिक वेबसाइट",
            websiteDesc: "अधिक टूल और जानकारी के लिए हमारे मुख्य केंद्र पर जाएँ।",
            websiteUrl: "https://all2ools.com",
            helpWithTitle: "हम आपकी कैसे मदद कर सकते हैं?",
            contactPoints: [
                { text: "तकनीकी समस्याएँ" },
                { text: "सुविधा अनुरोध" },
                { text: "साझेदारी और सहयोग" },
                { text: "प्रतिक्रिया और सुझाव" },
            ],
            feedbackTitle: "हम आपकी प्रतिक्रिया को महत्व देते हैं",
            feedbackDesc: "आपका अनुभव हमारे लिए मायने रखता है। यदि आपके पास विचार, सिफारिशें, या नई सुविधाएँ चाहते हैं - तो हम आपसे सुनना पसंद करेंगे।",
        },
        info: {
            title: "एक क्लिक में एआई टेक्स्ट को प्राकृतिक मानव लेखन में बदलें।",
            subtitle: "कोई संकेत नहीं, कोई चैटजीपीटी खाता नहीं, कोई जटिलता नहीं। बस पेस्ट करें, क्लिक करें, और तुरंत मानव-शैली की सामग्री प्राप्त करें।",
            comparisonTitle: "एआई ह्यूमनाइज़र बनाम अन्य एआई लेखक",
            comparisonHeaders: ["सुविधा", "एआई ह्यूमनाइज़र प्रो", "मानक एआई लेखक"],
            comparisonPoints: [
                { feature: "उपयोग में आसानी", humanizer: "एक-क्लिक रूपांतरण", chatGPT: "संकेत इंजीनियरिंग की आवश्यकता है" },
                { feature: "लेखन शैली", humanizer: "मानवीय खामियों और प्राकृतिक प्रवाह को जोड़ता है", chatGPT: "संरचित वाक्य, पूर्वानुमानित पैटर्न" },
                { feature: "एआई डिटेक्शन", humanizer: "विशेष रूप से डिटेक्टरों को बायपास करने के लिए डिज़ाइन किया गया", chatGPT: "अभी भी एआई-जनित के रूप में चिह्नित किया जा सकता है" },
                { feature: "खाता आवश्यक", humanizer: "कोई खाता आवश्यक नहीं", chatGPT: "एक उपयोगकर्ता खाते की आवश्यकता है" },
            ],
            faqTitle: "अक्सर पूछे जाने वाले प्रश्न",
            faqs: [
                { question: "मुझे चैटजीपीटी के बजाय इसका उपयोग क्यों करना चाहिए?", answer: "चैटजीपीटी शक्तिशाली है, लेकिन यह ऐसा टेक्स्ट बनाता है जो अभी भी एआई जैसा लगता है। हमारा ह्यूमनाइज़र विशेष रूप से प्राकृतिक मानवीय विविधताओं, भावनात्मक प्रवाह और वाक्य यादृच्छिकता के साथ टेक्स्ट को फिर से लिखने के लिए प्रशिक्षित है - जो इसे एआई डिटेक्टरों के लिए ज्ञेय बनाता है।" },
                { question: "क्या चैटजीपीटी वही काम कर सकता है?", answer: "उन्नत संकेतों, बार-बार के प्रयासों और ठीक-ठाक आउटपुट के बिना नहीं। हमारा टूल इसे तुरंत करता है।" },
                { question: "क्या ह्यूमनाइज़र अर्थ बदलता है?", answer: "नहीं। यह आपके मूल संदेश को बरकरार रखते हुए आपके टेक्स्ट को स्पष्ट रूप से फिर से लिखता है।" },
                { question: "क्या यह एआई डिटेक्शन टool पास करेगा?", answer: "हां, यह विशेष रूप से टेक्स्ट को ऐसा दिखाने के लिए डिज़ाइन किया गया है जैसे कि यह एक इंसान द्वारा लिखा गया था, जिससे डिटेक्शन सिस्टम को पास करने की संभावना बढ़ जाती है।" }
            ]
        },
        privacy: {
            title: "गोपनीयता नीति",
            subtitle: "आपकी गोपनीयता हमारी प्राथमिकता है।",
            lastUpdated: "अंतिम अपडेट",
            sections: [
                { title: "हम जो जानकारी एकत्र करते हैं", points: ["मानवीकरण या साहित्यिक चोरी की जाँच के लिए प्रस्तुत पाठ।", "डिवाइस जानकारी और ब्राउज़र प्रकार जैसे बुनियादी उपयोग डेटा।", "यदि आप हमसे संपर्क करते हैं तो वैकल्पिक जानकारी (नाम, ईमेल)।", "⚠️ हम आपकी सामग्री को स्थायी रूप से संग्रहीत या सहेजते नहीं हैं।"] },
                { title: "हम आपकी जानकारी का उपयोग कैसे करते हैं", points: ["हमारी एआई सेवाओं को प्रदान करने और बेहतर बनाने के लिए।", "उपयोगकर्ता अनुभव को बढ़ाने और दुरुपयोग को रोकने के लिए।", "समर्थन अनुरोधों का जवाब देने के लिए।", "हम आपके डेटा को कभी नहीं बेचते हैं।"] },
                { title: "पाठ और दस्तावेज़ प्रसंस्करण", points: ["आपके पाठ को कार्य के लिए अस्थायी रूप से संसाधित किया जाता है।", "इसे स्थायी रूप से संग्रहीत नहीं किया जाता है या तीसरे पक्ष के साथ साझा नहीं किया जाता है।", "कार्य पूरा होने के बाद सामग्री स्वचालित रूप से हटा दी जाती है।"] },
                { title: "कुकीज़", points: ["हम वेबसाइट कार्यों के लिए आवश्यक कुकीज़ का उपयोग करते हैं।", "विश्लेषिकी कुकीज़ हमें उपयोगकर्ता अनुभव को बेहतर बनाने में मदद करती हैं।", "आप किसी भी समय अपने ब्राउज़र में कुकीज़ को अक्षम कर सकते हैं।"] },
                { title: "तृतीय-पक्ष सेवाएँ", points: ["हम Google Analytics, Firebase होस्टिंग और भुगतान गेटवे का उपयोग कर सकते हैं।", "ये सेवाएँ अपनी संबंधित गोपनीयता नीतियों के तहत अपना डेटा एकत्र करती हैं।"] },
                { title: "आपके अधिकार", points: ["आप डेटा हटाने का अनुरोध कर सकते हैं या पूछ सकते हैं कि हम कौन सा डेटा रखते हैं।", "आप एनालिटिक्स से बाहर निकल सकते हैं।", "किसी भी अनुरोध के लिए support@all2ool.com पर हमसे संपर्क करें।"] }
            ],
            policyChangesTitle: "नीति में परिवर्तन",
            policyChangesDesc: "हम इस गोपनीयता नीति को कभी-कभी अपडेट कर सकते हैं। हमारे मंच का निरंतर उपयोग किसी भी परिवर्तन की स्वीकृति को इंगित करता है।",
        },
        terms: {
            title: "नियम और शर्तें",
            subtitle: "एआई ह्यूमनाइज़र प्रो में आपका स्वागत है। हमारी वेबसाइट या टूल का उपयोग करके, आप इन शर्तों से सहमत होते हैं।",
            termsSections: [
                { title: "हमारी सेवा का उपयोग", content: "आप हमारी प्लेटफ़ॉर्म का जिम्मेदारी से उपयोग करने और अवैध गतिविधियों, अकादमिक कदाचार, या सिस्टम के दुरुपयोग के लिए नहीं करने के लिए सहमत हैं। हमारे उपकरण लेखन सुधार और शैक्षिक उद्देश्यों के लिए हैं।" },
                { title: "सटीकता अस्वीकरण", content: "जबकि हमारे एआई उपकरण सटीकता के लिए प्रयास करते हैं, कोई भी उपकरण 100% सही नहीं होता है। परिणामों का उपयोग मार्गदर्शन के रूप में किया जाना चाहिए, न कि पूर्ण अधिकार के रूप में। आप अपने अंतिम आउटपुट को सत्यापित करने के लिए जिम्मेदार हैं।" },
                { title: "बौद्धिक संपदा", content: "सभी सुविधाएँ, सामग्री, डिज़ाइन और कोड AI Humanizer Pro के हैं। उपयोगकर्ता बिना अनुमति के कॉपी, संशोधित या पुनर्वितरित नहीं कर सकते हैं।" },
                { title: "दायित्व की सीमाएं", content: "हम सेवाओं के दुरुपयोग, गलत परिणामों से होने वाले नुकसान, या उपकरण के उपयोग से होने वाले अकादमिक/पेशेवर परिणामों के लिए जिम्मेदार नहीं हैं।" },
                { title: "सदस्यता और बिलिंग", content: "यदि आप प्रीमियम योजनाओं का उपयोग करते हैं, तो भुगतान रद्द होने तक आवर्ती होते हैं। रिफंड प्लेटफ़ॉर्म नीति का पालन करते हैं। दुरुपयोग से खाता समाप्त हो सकता है।" },
                { title: "शर्तों में परिवर्तन", content: "हम इन शर्तों को कभी भी अपडेट कर सकते हैं। अपडेट के बाद साइट का उपयोग करने का मतलब है कि आप नई शर्तों को स्वीकार करते हैं।" }
            ],
            contactTitle: "संपर्क",
            contactDesc: "प्रश्नों या चिंताओं के लिए, ईमेल करें:",
            contactEmail: "support@all2ool.com",
        }
    }
};
