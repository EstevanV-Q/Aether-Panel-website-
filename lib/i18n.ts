export type Locale = "en" | "es"

export interface SecurityEntry {
  ascii: string
  group: string
  title: string
  description: string
  highlight: string
}

type GroupKey = "security" | "installation" | "updates"

const groupLabels: Record<Locale, Record<GroupKey, string>> = {
  en: { security: "Security", installation: "Installation", updates: "Updates" },
  es: { security: "Seguridad", installation: "Instalación", updates: "Actualización" },
}

interface SecuritySource {
  ascii: string
  group: GroupKey
  en: { title: string; description: string; highlight: string }
  es: { title: string; description: string; highlight: string }
}

const securitySource: SecuritySource[] = [
  {
    ascii: "matrix-rain",
    group: "security",
    en: {
      title: "Leak-resistant passwords and sessions",
      description: "bcrypt authentication and sessions whose token is never stored in clear.",
      highlight:
        "The session token is a random UUID v4 and only its SHA-256 hash is stored in the database. Sessions last 1 hour of inactivity with sliding renewal.",
    },
    es: {
      title: "Contraseñas y sesiones resistentes a filtraciones",
      description: "Autenticación con bcrypt y sesiones cuyo token nunca se guarda en claro.",
      highlight:
        "El token de sesión es un UUID v4 aleatorio y en la base de datos solo se guarda su hash SHA-256. La sesión dura 1 hora de inactividad con renovación deslizante.",
    },
  },
  {
    ascii: "split-flap",
    group: "security",
    en: {
      title: "2FA/TOTP with single-use recovery",
      description: "A real second factor, with recovery codes that are never stored in clear either.",
      highlight:
        "10 single-use recovery codes are generated and stored as blake2b-256 hashes; regenerating them invalidates the previous ones and each code is deleted once used.",
    },
    es: {
      title: "2FA/TOTP con recuperación de un solo uso",
      description: "Segundo factor real, con códigos de recuperación que tampoco se almacenan en claro.",
      highlight:
        "Se generan 10 códigos de recuperación de un solo uso guardados como hash blake2b-256; regenerarlos invalida los anteriores y cada código se borra al usarse.",
    },
  },
  {
    ascii: "bar-chart",
    group: "security",
    en: {
      title: "Per-account rate limiting, not per IP",
      description: "Brute-force protection that works the same behind a reverse proxy.",
      highlight:
        "10 attempts per account every 15 minutes, shared across web login, OAuth2, SFTP password and 2FA codes.",
    },
    es: {
      title: "Limitador de intentos por cuenta, no por IP",
      description: "Protección contra fuerza bruta que funciona igual detrás de un proxy inverso.",
      highlight:
        "Se cuentan 10 intentos por cuenta cada 15 minutos, compartidos entre login web, OAuth2, contraseña SFTP y códigos 2FA.",
    },
  },
  {
    ascii: "glider-gun",
    group: "security",
    en: {
      title: "In-house proof-of-work anti-bot",
      description: "Built-in captcha enabled by default, with no third-party dependency.",
      highlight:
        "The SHA-256 challenge is signed with HMAC-SHA256, expires after 10 minutes and is accepted only once; the solution cannot be reused.",
    },
    es: {
      title: "Anti-bot propio por prueba de trabajo",
      description: "Captcha interno activado por defecto, sin depender de un tercero.",
      highlight:
        "El reto SHA-256 va firmado con HMAC-SHA256, caduca a los 10 minutos y solo se acepta una vez; la solución no se puede reutilizar.",
    },
  },
  {
    ascii: "glitch",
    group: "security",
    en: {
      title: "Same-origin protection for cookies and WebSocket",
      description: "Covers the CSRF that SameSite=Lax doesn't when the panel and a game server share an IP.",
      highlight:
        "SameOriginGuard rejects with 403 any request that carries the panel cookie, changes state and comes from another site.",
    },
    es: {
      title: "Protección de mismo origen para cookies y WebSocket",
      description:
        "Cubre el CSRF que SameSite=Lax no cubre cuando el panel y un servidor de juego comparten IP.",
      highlight:
        "SameOriginGuard rechaza con 403 toda petición que lleve cookie del panel, cambie estado y venga de otro sitio.",
    },
  },
  {
    ascii: "box-frames",
    group: "security",
    en: {
      title: "Hardened HTTP headers, CORS and logs",
      description: "A web surface with defence in depth.",
      highlight:
        "CORS allows calls from any origin, but with AllowCredentials = false: other sites can use a bearer token, never the user's cookie.",
    },
    es: {
      title: "Cabeceras HTTP, CORS y logs endurecidos",
      description: "Superficie web con defensas en profundidad.",
      highlight:
        "CORS permite llamadas desde cualquier origen, pero con AllowCredentials = false: otros sitios pueden usar un token bearer, nunca la cookie del usuario.",
    },
  },
  {
    ascii: "maze",
    group: "security",
    en: {
      title: "Permission model with hard boundaries",
      description: "Granular permissions that can't be escalated by storing a scope in the wrong place.",
      highlight:
        "There are more than 70 scopes; a server permission row only keeps server scopes, so an admin placed there is discarded.",
    },
    es: {
      title: "Modelo de permisos con límites duros",
      description: "Permisos granulares que no se pueden escalar guardando un scope en el sitio equivocado.",
      highlight:
        "Hay más de 70 scopes; una fila de permisos de servidor solo conserva scopes de servidor, así que un admin metido ahí se descarta.",
    },
  },
  {
    ascii: "morse",
    group: "security",
    en: {
      title: "Panel ↔ node trust with Ed25519 JWT",
      description: "Nodes don't accept orders without a valid signature bound to that specific node.",
      highlight:
        "The token audience is sha256('skypanel-daemon-aud:' + nodeSecret): a token captured on its way to one node is useless against another.",
    },
    es: {
      title: "Confianza panel ↔ nodo con JWT Ed25519",
      description: "Los nodos no aceptan órdenes sin una firma válida y ligada a ese nodo concreto.",
      highlight:
        "La audiencia del token es sha256('skypanel-daemon-aud:' + secretoDelNodo): un token capturado camino de un nodo no sirve contra otro.",
    },
  },
  {
    ascii: "terminal",
    group: "security",
    en: {
      title: "Billing API keys with least privilege",
      description: "WHMCS/Paymenter-style integrations without human sessions.",
      highlight:
        "Each key carries its own list of allowed actions and is checked on every route; it doesn't inherit an administrator's permissions.",
    },
    es: {
      title: "API keys de facturación con mínimo privilegio",
      description: "Integraciones tipo WHMCS/Paymenter sin sesiones humanas.",
      highlight:
        "Cada clave lleva su propia lista de acciones permitidas y se comprueba en cada ruta; no hereda los permisos de un administrador.",
    },
  },
  {
    ascii: "tv-static",
    group: "security",
    en: {
      title: "Secrets the API never returns",
      description: "Sensitive configuration can be written, but not read from the panel.",
      highlight:
        "GET /api/settings returns ******** for mail, Gemini, CurseForge, Discord webhooks, licence, S3, Cloudflare and Turnstile.",
    },
    es: {
      title: "Secretos que la API nunca devuelve",
      description: "La configuración sensible se puede escribir, pero no leer desde el panel.",
      highlight:
        "GET /api/settings devuelve ******** para correo, Gemini, CurseForge, webhooks de Discord, licencia, S3, Cloudflare y Turnstile.",
    },
  },
  {
    ascii: "filetree",
    group: "security",
    en: {
      title: "File confinement with openat2",
      description: "All file I/O stays inside the server folder, even with symbolic links.",
      highlight:
        "Paths are opened with openat2 and RESOLVE_BENEATH: the kernel rejects .., absolute paths and links that escape the root.",
    },
    es: {
      title: "Confinamiento de archivos con openat2",
      description:
        "Toda la E/S de archivos queda dentro de la carpeta del servidor, incluso ante enlaces simbólicos.",
      highlight:
        "Las rutas se abren con openat2 y RESOLVE_BENEATH: el kernel rechaza .., rutas absolutas y enlaces que salgan de la raíz.",
    },
  },
  {
    ascii: "cube",
    group: "security",
    en: {
      title: "Isolation of game containers",
      description: "Every server runs in Docker under an unprivileged user with kernel limits.",
      highlight:
        "The game runs as 988:988, with dangerous capabilities dropped, no-new-privileges and a limit of 4,096 processes/threads per container.",
    },
    es: {
      title: "Aislamiento de los contenedores de juego",
      description: "Cada servidor corre en Docker con un usuario sin privilegios y límites de kernel.",
      highlight:
        "El juego corre como 988:988, con capacidades peligrosas eliminadas, no-new-privileges y un límite de 4.096 procesos/hilos por contenedor.",
    },
  },
  {
    ascii: "radar",
    group: "security",
    en: {
      title: "SSRF defence in template downloads",
      description: "URLs edited by a customer can't reach internal node services.",
      highlight:
        "Loopback, link-local (including cloud metadata) and multicast are always rejected; private networks are rejected by default.",
    },
    es: {
      title: "Defensa SSRF en descargas de plantillas",
      description: "Las URLs que edita un cliente no pueden alcanzar servicios internos del nodo.",
      highlight:
        "Loopback, link-local (incluidos los metadatos de nube) y multicast se rechazan siempre; las redes privadas, por defecto.",
    },
  },
  {
    ascii: "boot-log",
    group: "security",
    en: {
      title: "Auditing and traceability",
      description: "There is evidence of access and changes, with retention and without leaking tokens in logs.",
      highlight:
        "The activity log records logins, failures and changes with IP and browser, with 90-day retention.",
    },
    es: {
      title: "Auditoría y trazabilidad",
      description: "Hay evidencia de accesos y cambios, con retención y sin filtrar tokens en los logs.",
      highlight:
        "El registro de actividad guarda inicios de sesión, fallos y cambios con IP y navegador, con retención de 90 días.",
    },
  },
  {
    ascii: "spinners",
    group: "security",
    en: {
      title: "Supply chain and CI with security controls",
      description: "The project is analysed automatically on every push and pull request.",
      highlight:
        "The workflow runs tests with -race, gofmt, go vet, golangci-lint, Staticcheck, gosec and three Trivy scans.",
    },
    es: {
      title: "Cadena de suministro y CI con controles de seguridad",
      description: "El proyecto se analiza automáticamente en cada push y pull request.",
      highlight:
        "El workflow ejecuta tests con -race, gofmt, go vet, golangci-lint, Staticcheck, gosec y tres escaneos de Trivy.",
    },
  },
  {
    ascii: "progress-bar",
    group: "installation",
    en: {
      title: "Reproducible installer with mutual exclusion",
      description: "A single idempotent script that refuses to run twice at once.",
      highlight:
        "It uses set -Eeuo pipefail, umask 022 and a flock on /run/aetherpanel-install.lock: two simultaneous runs can't overwrite each other.",
    },
    es: {
      title: "Instalador reproducible y con exclusión mutua",
      description: "Un único script idempotente que se niega a correr dos veces a la vez.",
      highlight:
        "Usa set -Eeuo pipefail, umask 022 y un flock sobre /run/aetherpanel-install.lock: dos ejecuciones simultáneas no pueden pisarse.",
    },
  },
  {
    ascii: "dna-helix",
    group: "installation",
    en: {
      title: "Dependencies with origin verification",
      description: "No binary or repository is trusted blindly.",
      highlight:
        "Docker's GPG key is compared against the official fingerprint 9DC858229FC7DD38854AE2D88D81803C0EBFCD88.",
    },
    es: {
      title: "Dependencias con verificación de origen",
      description: "No se confía en cualquier binario o repositorio.",
      highlight:
        "La clave GPG de Docker se compara contra la huella oficial 9DC858229FC7DD38854AE2D88D81803C0EBFCD88.",
    },
  },
  {
    ascii: "rain",
    group: "installation",
    en: {
      title: "Generated secrets and restrictive permissions",
      description: "Passwords aren't written on the command line or left readable by other users.",
      highlight:
        "Passwords come from /dev/urandom and the admin one is passed via an environment variable, never through argv.",
    },
    es: {
      title: "Secretos generados y permisos restrictivos",
      description:
        "Las contraseñas no se escriben en la línea de comandos ni quedan legibles para otros usuarios.",
      highlight:
        "Las contraseñas salen de /dev/urandom y la del administrador se pasa por variable de entorno, nunca por argv.",
    },
  },
  {
    ascii: "tunnel",
    group: "installation",
    en: {
      title: "Database and ports exposed only where they should be",
      description: "Installing with a domain reduces the network surface.",
      highlight:
        "With a domain and Nginx, the panel port is published only on 127.0.0.1: you can't get in via http://IP:8080 and skip HTTPS.",
    },
    es: {
      title: "Base de datos y puertos expuestos solo donde deben",
      description: "La instalación con dominio reduce la superficie de red.",
      highlight:
        "Con dominio y Nginx, el puerto del panel se publica solo en 127.0.0.1: no se puede entrar por http://IP:8080 saltándose el HTTPS.",
    },
  },
  {
    ascii: "lighthouse",
    group: "installation",
    en: {
      title: "Correct HTTPS and primary URL from the first boot",
      description: "The install leaves the panel ready for Secure cookies and tamper-proof links.",
      highlight:
        "With --domain --ssl a Let's Encrypt certificate is requested via HTTP-01, renews itself and Nginx reloads after renewal.",
    },
    es: {
      title: "HTTPS y URL principal correctos desde el primer arranque",
      description: "La instalación deja el panel listo para cookies Secure y enlaces no manipulables.",
      highlight:
        "Con --domain --ssl se pide un certificado de Let's Encrypt por HTTP-01, se renueva solo y Nginx se recarga tras la renovación.",
    },
  },
  {
    ascii: "solar-system",
    group: "installation",
    en: {
      title: "Node joining with a single-use code",
      description: "Adding a node doesn't force you to copy secrets by hand or open a session.",
      highlight:
        "The code is generated from 20 random bytes in base32, stored only as a SHA-256 hash, lasts one hour and is invalidated when used.",
    },
    es: {
      title: "Unión de nodos con código de un solo uso",
      description: "Añadir un nodo no obliga a copiar secretos a mano ni a abrir una sesión.",
      highlight:
        "El código se genera con 20 bytes aleatorios en base32, se guarda solo como hash SHA-256, dura una hora y se invalida al usarse.",
    },
  },
  {
    ascii: "hourglass",
    group: "installation",
    en: {
      title: "Destructive operations with friction",
      description: "Uninstalling or reinstalling is not an accidental click.",
      highlight:
        "Options that delete data ask you to type a confirmation word; before deleting, a backup of the database and storage/ is offered.",
    },
    es: {
      title: "Operaciones destructivas con fricción",
      description: "Desinstalar o reinstalar no es un clic accidental.",
      highlight:
        "Las opciones que borran datos piden escribir una palabra de confirmación; antes de borrar se ofrece una copia de la base de datos y de storage/.",
    },
  },
  {
    ascii: "newtons-cradle",
    group: "updates",
    en: {
      title: "Update with verified backup and rollback",
      description: "The install.sh --update path is designed not to leave the panel broken.",
      highlight:
        "It saves the current image as :previous and the previous commit; if the new version doesn't start, it goes back to the previous code and image.",
    },
    es: {
      title: "Actualización con copia verificada y vuelta atrás",
      description: "La ruta install.sh --update está pensada para no dejar el panel roto.",
      highlight:
        "Guarda la imagen actual como :anterior y el commit previo; si la versión nueva no arranca, vuelve al código y a la imagen anteriores.",
    },
  },
  {
    ascii: "fractal-tree",
    group: "updates",
    en: {
      title: "Updates don't switch branches or overwrite local config",
      description: "The classic 'I updated and lost my configuration' is avoided.",
      highlight:
        ".env is copied before checkout/pull and restored afterwards; docker-compose.override.yml is outside git and survives.",
    },
    es: {
      title: "La actualización no cambia de rama ni pisa la configuración local",
      description: "Se evita el clásico 'me actualicé y perdí mi configuración'.",
      highlight:
        "El .env se copia antes del checkout/pull y se restaura después; docker-compose.override.yml está fuera de git y sobrevive.",
    },
  },
  {
    ascii: "cpu-meters",
    group: "updates",
    en: {
      title: "Build before restarting",
      description: "Compilation doesn't take down the running panel.",
      highlight:
        "panelUpdate.sh runs docker compose build while the previous panel keeps working; only then does it run docker compose up -d.",
    },
    es: {
      title: "Se construye antes de reiniciar",
      description: "La compilación no tumba el panel en marcha.",
      highlight:
        "panelUpdate.sh ejecuta docker compose build mientras el panel anterior sigue funcionando; solo después hace docker compose up -d.",
    },
  },
  {
    ascii: "gauge",
    group: "updates",
    en: {
      title: "Update check with a CI gate",
      description: "An update isn't offered for no reason: the deployed commit is compared with the branch tip.",
      highlight:
        "Before offering it, the CI workflow_runs for the new commit are checked: if they are pending or have failed, the update isn't offered.",
    },
    es: {
      title: "Comprobación de actualización con puerta de CI",
      description:
        "No se ofrece una actualización porque sí: se compara el commit desplegado con la punta de la rama.",
      highlight:
        "Antes de ofrecerla se consultan los workflow_runs de CI sobre el commit nuevo: si están pendientes o han fallado, la actualización no se ofrece.",
    },
  },
  {
    ascii: "sierpinski",
    group: "updates",
    en: {
      title: "Update endpoints with permissions and traceability",
      description: "Updating isn't available to just any user.",
      highlight: "The endpoints require settings.edit; node endpoints require the panel's Ed25519 JWT.",
    },
    es: {
      title: "Endpoints de actualización con permisos y trazabilidad",
      description: "Actualizar no está al alcance de cualquier usuario.",
      highlight: "Los endpoints exigen settings.edit; los del nodo exigen el JWT Ed25519 del panel.",
    },
  },
  {
    ascii: "contour-map",
    group: "updates",
    en: {
      title: "Bounded update channel",
      description: "Entries coming from GitHub or the repository are validated before use.",
      highlight:
        "GitHub queries are anonymous, with a 15-second timeout and an 8 MB limit; the commit SHA and branch are validated with regular expressions.",
    },
    es: {
      title: "Canal de actualización acotado",
      description: "Las entradas que vienen de GitHub o del repositorio se validan antes de usarse.",
      highlight:
        "Las consultas a GitHub son anónimas, con timeout de 15 segundos y límite de 8 MB; el SHA del commit y la rama se validan con expresiones regulares.",
    },
  },
]

export function getSecurityShowcase(locale: Locale): SecurityEntry[] {
  return securitySource.map((item) => ({
    ascii: item.ascii,
    group: groupLabels[locale][item.group],
    ...item[locale],
  }))
}

export const dictionaries = {
  en: {
    nav: {
      docs: "Docs",
      stats: "Stats",
      deployed: "Deployed Worldwide",
      features: "Features",
      faq: "FAQ",
      install: "Install",
      menu: "Toggle menu",
      language: "Language",
      skipToContent: "Skip to content",
    },
    panel: {
      version: "Version",
      tech: "Technologies",
      news: "What's new in v2.2.0",
      newsItems: [
        "Community templates and visual editor",
        "Granular permissions per role and server",
        "Live console over WebSocket",
        "Secure by default, no add-ons",
      ],
      project: "Project",
      projectName: "Aether Panel",
      projectText:
        "Open-source panel for game servers and services. Every server in its own Docker container, no licence fees, ever.",
      donate: "Donate",
    },
    hero: {
      prefix: "All your",
      line2: "servers. One panel.",
      words: ["Minecraft", "Rust", "Discord bots", "websites", "game servers", "Docker", "your panel"],
      copied: "Copied!",
      copy: "Copy install command",
      dashboardAlt: "Aether Panel dashboard",
    },
    partners: "Projects and communities that back Aether Panel",
    metrics: {
      lead: "Server ",
      accent: "Stats",
      tail: " at Scale",
      subtitle: "One command on a Linux box with Docker. The installer does the rest.",
      panelsLabel: "ACTIVE PANELS",
      panelsDesc: (days: number) => `reporting in the last ${days} days`,
      serversLabel: "SERVERS RUNNING",
      serversDesc: "across all reporting panels",
    },
    security: {
      eyebrow: "panel security",
      title: "Your security, always up to date",
      subtitle: "Passwords, sessions, permissions and isolation: security in depth at every layer of the panel.",
    },
    map: {
      eyebrow: "DEPLOYED WORLDWIDE",
      title: "Your servers, anywhere",
      subtitle: "Add servers as secondary nodes and manage them from the main panel.",
      alt: "World map",
      oceanLabel:
        "An ASCII ocean seen from above: three sharks of different sizes, a hammerhead and schools of small fish swimming.",
      logoAlt: "Partner logo",
    },
    carousel: {
      eyebrow: "Template library",
      title: "50 templates, one click away",
      subtitle:
        "From Minecraft and Rust to MySQL and MongoDB — choose a template, set your resources and launch in one click.",
      label: "Template gallery",
      roledescription: "carousel",
      of: "of",
      categories: {
        games: "Game server",
        apps: "App, bot or service",
        databases: "Database",
      },
      alts: [
        "Minecraft: Java Edition",
        "Minecraft Bedrock",
        "Rust",
        "ARK: Survival Evolved",
        "FiveM (GTA V)",
        "Palworld Dedicated Server",
        "Valheim Dedicated Server",
        "Counter-Strike 2",
        "Counter Strike: Source",
        "Counter Strike 1.6",
        "Team Fortress 2",
        "Garry's Mod",
        "Terraria",
        "Satisfactory",
        "Factorio",
        "7 Days to Die",
        "Project Zomboid",
        "Don't Starve Together",
        "Core Keeper",
        "ECO - Global Survival",
        "ARMA3",
        "Arma Reforger",
        "SQUAD Dedicated Server",
        "Insurgency: Sandstorm",
        "Killing Floor 2",
        "Left 4 Dead 2",
        "Mordhau",
        "Barotrauma",
        "Starbound",
        "Unturned",
        "Hytale",
        "Necesse",
        "Survive The Nights",
        "Vintage Story Server",
        "Discord Bot",
        "Node.js App",
        "Python App",
        "Go App",
        "Java App",
        ".NET App",
        "PHP App",
        "Laravel",
        "Bun App",
        "n8n",
        "Lavalink",
        "Teamspeak 3",
        "PostgreSQL",
        "MariaDB",
        "MongoDB",
        "Redis",
      ],
    },
    features: {
      eyebrow: "PANEL FEATURES",
      title: "Everything you expect from a hosting panel",
      subtitle:
        "From live console and performance stats to file management and role permissions — everything ships as defaults, with no paid add-ons.",
      items: [
        { title: "Live Console", desc: "Send commands and follow the log in real time over WebSocket" },
        {
          title: "Performance Stats",
          desc: "CPU, memory, disk and network per server, with 24h and 7-day history",
        },
        {
          title: "File Manager",
          desc: "Drag and drop files, folder and archive uploads, native SFTP on every node",
        },
        {
          title: "Community Templates",
          desc: "61 templates ready to go, plus a visual editor to build your own",
        },
      ],
      previewAlt: "Feature preview",
      downloadAlt: "Download",
    },
    faq: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      lead: "Frequently asked ",
      accent: "questions",
      tail: "?",
      subtitle: "Everything you need to know about Aether Panel and our open-source game server platform.",
      items: [
        {
          q: "Is it free?",
          a: "Yes. Aether Panel is released under the Apache 2.0 license: you can use, modify and distribute it, including in a hosting business.",
        },
        {
          q: "What do I need to install it?",
          a: "A Linux box with Docker. One command installs Docker if missing, builds the image, sets up Nginx, Let's Encrypt and the firewall, and creates your admin user. Tested on Ubuntu, Debian, Rocky Linux, Arch and openSUSE.",
        },
        {
          q: "Is it only for games?",
          a: "No. While it's built for game servers (Minecraft, Rust, ARK, FiveM, Palworld, Valheim, Counter-Strike and more), it also runs Discord bots, websites, Node.js, Python, Go, PHP, Laravel, databases and anything you can containerize.",
        },
        {
          q: "Is it related to PufferPanel?",
          a: "No. Aether Panel is an independent open-source project written in Go, with its own frontend in Astro and React.",
        },
        {
          q: "Can I use several machines?",
          a: "Yes. Add servers as secondary nodes and manage them from the main panel. Each node runs only the daemon and pulls its own base images.",
        },
        {
          q: "Can I sell servers with it?",
          a: "Yes. The Apache 2.0 license allows you to use Aether Panel in a hosting business. There are no licence fees, ever.",
        },
      ],
    },
    cta: {
      badge: "Open source. Always free.",
      title: "Your panel, up and running before your coffee cools.",
      subtitle: "One command on a Linux server with Docker. No licence fees, no paid add-ons.",
      button: "Install for free",
    },
    footer: {
      brandText: "Open-source panel for game servers and services. Version 2.2.0, Apache 2.0 license.",
      project: "Project",
      ecosystem: "Ecosystem",
      docs: "Docs",
      docsText: "Installation, API reference and troubleshooting.",
      github: "GitHub",
      issues: "Issues",
      installation: "Installation",
      api: "API",
      discord: "Discord",
      donate: "Donate",
      services: "Aether Services",
      templates: "Templates",
      emailPlaceholder: "Enter your email",
      subscribe: "Subscribe",
      rights: "© 2025 Aether Panel. All rights reserved.",
      privacy: "Privacy Policy",
      terms: "Terms of Service",
      cookies: "Cookie Settings",
      githubLabel: "GitHub",
      discordLabel: "Discord",
      donateLabel: "Donate",
    },
    heroParagraph: {
      before: "The open-source game server panel for ",
      discord: "Discord bots",
      afterWebsites: " and websites, side by side. Every server in its own ",
      docker: "Docker container",
      afterDocker: ", on your machine, with ",
      noFees: "no licence fees",
      end: ".",
    },
  },
  es: {
    nav: {
      docs: "Docs",
      stats: "Estadísticas",
      deployed: "Despliegue",
      features: "Funciones",
      faq: "FAQ",
      install: "Instalar",
      menu: "Abrir menú",
      language: "Idioma",
      skipToContent: "Saltar al contenido",
    },
    panel: {
      version: "Versión",
      tech: "Tecnologías",
      news: "Novedades v2.2.0",
      newsItems: [
        "Plantillas comunitarias y editor visual",
        "Permisos granulares por rol y servidor",
        "Consola en vivo por WebSocket",
        "Seguridad por defecto, sin complementos",
      ],
      project: "Proyecto",
      projectName: "Aether Panel",
      projectText:
        "Panel de código abierto para servidores de juegos y servicios. Cada servidor en su propio contenedor Docker, sin costes de licencia, nunca.",
      donate: "Donar",
    },
    hero: {
      prefix: "Todos tus",
      line2: "en un solo panel.",
      words: ["Minecraft", "Rust", "bots de Discord", "sitios web", "juegos", "contenedores", "proyectos"],
      copied: "¡Copiado!",
      copy: "Copiar comando de instalación",
      dashboardAlt: "Panel de Aether Panel",
    },
    partners: "Proyectos y comunidades que respaldan Aether Panel",
    metrics: {
      lead: "Estadísticas ",
      accent: "de la red",
      tail: "",
      subtitle: "Un comando en un servidor Linux con Docker. El instalador hace el resto.",
      panelsLabel: "PANELES ACTIVOS",
      panelsDesc: (days: number) => `han reportado en los últimos ${days} días`,
      serversLabel: "SERVIDORES EN MARCHA",
      serversDesc: "en todos los paneles que reportan",
    },
    security: {
      eyebrow: "seguridad del panel",
      title: "Tu seguridad, siempre al día",
      subtitle:
        "Contraseñas, sesiones, permisos y aislamiento: seguridad en profundidad en cada capa del panel.",
    },
    map: {
      eyebrow: "DESPLEGADO EN TODO EL MUNDO",
      title: "Tus servidores, donde quieras",
      subtitle: "Añade servidores como nodos secundarios y gestiónalos desde el panel principal.",
      alt: "Mapa del mundo",
      oceanLabel:
        "Un océano ASCII visto desde arriba: tres tiburones de distintos tamaños, un tiburón martillo y bancos de peces pequeños nadando.",
      logoAlt: "Logo de colaborador",
    },
    carousel: {
      eyebrow: "Biblioteca de plantillas",
      title: "50 plantillas, a un clic",
      subtitle:
        "Desde Minecraft y Rust hasta MySQL y MongoDB: elige una plantilla, ajusta los recursos y arranca en un clic.",
      label: "Galería de plantillas",
      roledescription: "carrusel",
      of: "de",
      categories: {
        games: "Servidor de juego",
        apps: "Aplicación, bot o servicio",
        databases: "Base de datos",
      },
      alts: [
        "Minecraft: Edición Java",
        "Minecraft Bedrock",
        "Rust",
        "ARK: Survival Evolved",
        "FiveM (GTA V)",
        "Servidor dedicado de Palworld",
        "Servidor dedicado de Valheim",
        "Counter-Strike 2",
        "Counter Strike: Source",
        "Counter Strike 1.6",
        "Team Fortress 2",
        "Garry's Mod",
        "Terraria",
        "Satisfactory",
        "Factorio",
        "7 Days to Die",
        "Project Zomboid",
        "Don't Starve Together",
        "Core Keeper",
        "ECO - Global Survival",
        "ARMA3",
        "Arma Reforger",
        "Servidor dedicado de SQUAD",
        "Insurgency: Sandstorm",
        "Killing Floor 2",
        "Left 4 Dead 2",
        "Mordhau",
        "Barotrauma",
        "Starbound",
        "Unturned",
        "Hytale",
        "Necesse",
        "Survive The Nights",
        "Servidor de Vintage Story",
        "Bot de Discord",
        "Aplicación Node.js",
        "Aplicación Python",
        "Aplicación Go",
        "Aplicación Java",
        "Aplicación .NET",
        "Aplicación PHP",
        "Laravel",
        "Aplicación Bun",
        "n8n",
        "Lavalink",
        "Teamspeak 3",
        "PostgreSQL",
        "MariaDB",
        "MongoDB",
        "Redis",
      ],
    },
    features: {
      eyebrow: "FUNCIONES DEL PANEL",
      title: "Todo lo que esperas de un panel de hosting",
      subtitle:
        "Desde consola en vivo y estadísticas de rendimiento hasta gestión de archivos y permisos por rol: todo viene de serie, sin complementos de pago.",
      items: [
        { title: "Consola en vivo", desc: "Envía comandos y sigue el log en tiempo real por WebSocket" },
        {
          title: "Estadísticas de rendimiento",
          desc: "CPU, memoria, disco y red por servidor, con histórico de 24 h y 7 días",
        },
        {
          title: "Gestor de archivos",
          desc: "Arrastra y suelta archivos, sube carpetas y comprimidos, SFTP nativo en cada nodo",
        },
        {
          title: "Plantillas de la comunidad",
          desc: "61 plantillas listas para usar, más un editor visual para crear las tuyas",
        },
      ],
      previewAlt: "Vista previa de la función",
      downloadAlt: "Descargar",
    },
    faq: {
      eyebrow: "PREGUNTAS FRECUENTES",
      lead: "Preguntas ",
      accent: "frecuentes",
      tail: "",
      subtitle: "Todo lo que necesitas saber sobre Aether Panel y nuestra plataforma open source de servidores de juegos.",
      items: [
        {
          q: "¿Es gratis?",
          a: "Sí. Aether Panel se publica bajo la licencia Apache 2.0: puedes usarlo, modificarlo y distribuirlo, incluso en un negocio de hosting.",
        },
        {
          q: "¿Qué necesito para instalarlo?",
          a: "Un servidor Linux con Docker. Un solo comando instala Docker si falta, construye la imagen, configura Nginx, Let's Encrypt y el firewall, y crea tu usuario administrador. Probado en Ubuntu, Debian, Rocky Linux, Arch y openSUSE.",
        },
        {
          q: "¿Es solo para juegos?",
          a: "No. Aunque está pensado para servidores de juegos (Minecraft, Rust, ARK, FiveM, Palworld, Valheim, Counter-Strike y más), también ejecuta bots de Discord, webs, Node.js, Python, Go, PHP, Laravel, bases de datos y cualquier cosa que puedas meter en un contenedor.",
        },
        {
          q: "¿Tiene relación con PufferPanel?",
          a: "No. Aether Panel es un proyecto open source independiente escrito en Go, con su propio frontend en Astro y React.",
        },
        {
          q: "¿Puedo usar varias máquinas?",
          a: "Sí. Añade servidores como nodos secundarios y gestiónalos desde el panel principal. Cada nodo solo ejecuta el daemon y descarga sus propias imágenes base.",
        },
        {
          q: "¿Puedo vender servidores con él?",
          a: "Sí. La licencia Apache 2.0 te permite usar Aether Panel en un negocio de hosting. Sin costes de licencia, nunca.",
        },
      ],
    },
    cta: {
      badge: "Código abierto. Siempre gratis.",
      title: "Tu panel, funcionando antes de que se enfríe el café.",
      subtitle: "Un comando en un servidor Linux con Docker. Sin costes de licencia, sin complementos de pago.",
      button: "Instalar gratis",
    },
    footer: {
      brandText: "Panel open source para servidores de juegos y servicios. Versión 2.2.0, licencia Apache 2.0.",
      project: "Proyecto",
      ecosystem: "Ecosistema",
      docs: "Documentación",
      docsText: "Instalación, referencia de la API y solución de problemas.",
      github: "GitHub",
      issues: "Incidencias",
      installation: "Instalación",
      api: "API",
      discord: "Discord",
      donate: "Donar",
      services: "Aether Services",
      templates: "Plantillas",
      emailPlaceholder: "Tu correo electrónico",
      subscribe: "Suscribirse",
      rights: "© 2025 Aether Panel. Todos los derechos reservados.",
      privacy: "Política de privacidad",
      terms: "Términos del servicio",
      cookies: "Configuración de cookies",
      githubLabel: "GitHub",
      discordLabel: "Discord",
      donateLabel: "Donar",
    },
    heroParagraph: {
      before: "El panel open source para servidores de juegos con ",
      discord: "bots de Discord",
      afterWebsites: " y webs, uno al lado del otro. Cada servidor en su propio ",
      docker: "contenedor Docker",
      afterDocker: ", en tu máquina y ",
      noFees: "sin costes de licencia",
      end: ".",
    },
  },
}
