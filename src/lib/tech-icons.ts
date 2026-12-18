import {
  siAngular,
  siBlender,
  siCloudflare,
  siDocker,
  siExpress,
  siFastapi,
  siGithub,
  siGithubactions,
  siHelm,
  siKubernetes,
  siLivekit,
  siMediapipe,
  siMinio,
  siMongodb,
  siNestjs,
  siNextdotjs,
  siNodedotjs,
  siOpenapiinitiative,
  siPino,
  siPnpm,
  siPostgresql,
  siPrisma,
  siPython,
  siRabbitmq,
  siReact,
  siReactrouter,
  siRedis,
  siBiome,
  siResend,
  siSentry,
  siSocketdotio,
  siSupabase,
  siSwagger,
  siTailwindcss,
  siThreedotjs,
  siTraefikproxy,
  siTypescript,
  siVite,
  siVitest,
  siWebrtc,
  siWhatsapp,
  siZod,
  type SimpleIcon,
} from "simple-icons"

export type TechIcon = {
  title: string
  path: string
  /** Cor oficial suavizada para fundo escuro (hex com #). */
  color: string
}

/** Logos locais (marcas ausentes ou removidas do simple-icons). */
const LOCAL: Record<string, TechIcon> = {
  openai: {
    title: "OpenAI",
    color: softHex("412991"),
    path: "M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .5109 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2597 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.1419.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.1419-.0852-4.783-2.7622a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z",
  },
  bullmq: {
    title: "BullMQ",
    color: softHex("E31C23"),
    // Marca tipográfica simples (BullMQ não está no simple-icons)
    path: "M4.5 7.5h3.2c1.85 0 3.05 1.05 3.05 2.7 0 1.15-.65 2.05-1.7 2.45L11.2 16.5H8.85l-1.85-3.55H6.7V16.5H4.5V7.5zm2.2 1.85v2.55h1.05c.85 0 1.35-.4 1.35-1.25s-.5-1.3-1.35-1.3H6.7zM13.2 16.5V7.5h5.55v1.9h-3.35v1.55h3.05v1.8h-3.05v1.85h3.5V16.5H13.2z",
  },
  aws: {
    title: "AWS",
    color: softHex("FF9900"),
    path: "M6.763 10.036c0 .296.032.535.088.71.064.176.144.368.256.576.04.063.056.127.056.183 0 .08-.048.16-.152.24l-.503.335a.383.383 0 0 1-.208.072c-.08 0-.16-.04-.239-.112a2.47 2.47 0 0 1-.287-.375 6.18 6.18 0 0 1-.248-.471c-.622.734-1.405 1.101-2.347 1.101-.67 0-1.205-.191-1.596-.574-.391-.384-.59-.894-.59-1.533 0-.678.239-1.23.726-1.644.487-.415 1.133-.623 1.955-.623.272 0 .551.024.846.064.296.04.6.104.918.176v-.583c0-.607-.127-1.03-.375-1.277-.255-.248-.686-.367-1.3-.367-.28 0-.568.031-.863.103-.295.072-.583.16-.862.272a2.287 2.287 0 0 1-.28.104.488.488 0 0 1-.127.023c-.112 0-.168-.08-.168-.247v-.391c0-.128.016-.224.056-.28a.597.597 0 0 1 .224-.167c.279-.144.614-.264 1.005-.36a4.84 4.84 0 0 1 1.246-.151c.95 0 1.644.216 2.091.647.439.43.662 1.085.662 1.963v2.586zm-3.24 1.214c.263 0 .534-.048.822-.144.287-.096.543-.271.758-.51.128-.152.224-.32.272-.512.047-.191.08-.423.08-.694v-.335a6.66 6.66 0 0 0-.735-.136 6.02 6.02 0 0 0-.75-.048c-.535 0-.926.104-1.19.32-.263.215-.39.518-.39.917 0 .375.095.655.295.846.191.2.47.296.838.296zm6.41.862c-.144 0-.24-.024-.304-.08-.064-.048-.12-.16-.168-.311L7.586 5.55a1.398 1.398 0 0 1-.072-.32c0-.128.064-.2.191-.2h.783c.151 0 .255.025.31.08.065.048.113.16.16.312l1.342 5.284 1.245-5.284c.04-.16.088-.264.151-.312a.549.549 0 0 1 .32-.08h.638c.152 0 .256.025.32.08.063.048.12.16.151.312l1.261 5.348 1.381-5.348c.048-.16.104-.264.16-.312a.52.52 0 0 1 .311-.08h.743c.127 0 .2.065.2.2 0 .04-.009.08-.017.128a1.137 1.137 0 0 1-.056.2l-1.923 6.17c-.048.16-.104.263-.168.311a.51.51 0 0 1-.303.08h-.687c-.151 0-.255-.024-.32-.08-.063-.056-.119-.16-.15-.32l-1.238-5.148-1.23 5.14c-.04.16-.087.264-.15.32-.065.056-.177.08-.32.08zm10.256.215c-.415 0-.83-.048-1.229-.143-.399-.096-.71-.2-.918-.32-.128-.071-.215-.151-.247-.223a.563.563 0 0 1-.048-.224v-.407c0-.167.064-.247.183-.247.048 0 .096.008.144.024.048.016.12.048.2.08.271.12.566.215.878.279.319.064.63.096.95.096.502 0 .894-.088 1.165-.264a.86.86 0 0 0 .415-.758.777.777 0 0 0-.215-.559c-.144-.151-.416-.287-.807-.415l-1.157-.36c-.583-.183-1.014-.454-1.277-.813a1.902 1.902 0 0 1-.4-1.158c0-.335.073-.63.216-.886.144-.255.335-.479.575-.654.24-.184.51-.32.83-.415.32-.096.655-.136 1.006-.136.175 0 .359.008.535.032.183.024.35.056.518.088.16.04.312.08.455.127.144.048.256.096.336.144a.69.69 0 0 1 .24.2.43.43 0 0 1 .071.263v.375c0 .168-.064.256-.184.256a.83.83 0 0 1-.303-.096 3.652 3.652 0 0 0-1.532-.311c-.455 0-.815.071-1.062.223-.248.152-.375.383-.375.71 0 .224.08.416.24.567.159.152.454.304.877.44l1.134.358c.574.184.99.44 1.237.767.247.327.367.702.367 1.117 0 .343-.072.655-.207.926-.144.272-.336.511-.583.703-.248.2-.543.343-.886.447-.36.111-.734.167-1.142.167zM21.698 16.207c-2.626 1.94-6.442 2.969-9.722 2.969-4.598 0-8.74-1.7-11.87-4.526-.247-.223-.024-.527.272-.351 3.384 1.963 7.559 3.153 11.877 3.153 2.914 0 6.114-.607 9.06-1.852.439-.2.814.287.383.607zm1.094-1.246c-.336-.43-2.22-.207-3.074-.103-.255.032-.295-.192-.063-.36 1.5-1.053 3.967-.75 4.254-.399.287.36-.08 2.826-1.485 4.007-.215.184-.423.088-.327-.151.32-.79 1.03-2.57.695-2.994z",
  },
  asaas: {
    title: "Asaas",
    color: softHex("0A4D8C"),
    // Marca tipográfica simples (Asaas não está no simple-icons)
    path: "M4.4 16.5 8.1 7.5h2.55l3.7 9H12.1l-.7-1.85H7.35L6.65 16.5H4.4zm3.35-3.55h2.85L9.15 9.7 7.75 12.95zM15.35 16.5V7.5h2.2v7.15h3.55v1.85h-5.75z",
  },
}

function softHex(hex: string): string {
  const raw = hex.replace("#", "")
  let r = Number.parseInt(raw.slice(0, 2), 16)
  let g = Number.parseInt(raw.slice(2, 4), 16)
  let b = Number.parseInt(raw.slice(4, 6), 16)
  const mix = (c: number, target: number, amount: number) =>
    Math.round(c + (target - c) * amount)
  const luminance = () => (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255

  // Clareia logos pretas/cinza-escuro para contraste no tema dark
  let guard = 0
  while (luminance() < 0.5 && guard < 8) {
    r = mix(r, 255, 0.18)
    g = mix(g, 255, 0.18)
    b = mix(b, 255, 0.18)
    guard += 1
  }
  // Suaviza branco puro para não “estourar” no fundo
  if (luminance() > 0.93) {
    r = mix(r, 210, 0.2)
    g = mix(g, 210, 0.2)
    b = mix(b, 210, 0.2)
  }

  const to = (c: number) => c.toString(16).padStart(2, "0")
  return `#${to(r)}${to(g)}${to(b)}`
}

function fromSimple(icon: SimpleIcon, brandHex?: string): TechIcon {
  return {
    title: icon.title,
    path: icon.path,
    color: softHex(brandHex ?? icon.hex),
  }
}

const BY_KEY: Record<string, TechIcon> = {
  "node.js": fromSimple(siNodedotjs),
  nestjs: fromSimple(siNestjs),
  typescript: fromSimple(siTypescript),
  python: fromSimple(siPython),
  fastapi: fromSimple(siFastapi),
  "apis rest": fromSimple(siOpenapiinitiative),
  "rest apis": fromSimple(siSwagger),
  websockets: fromSimple(siSocketdotio, "A0A0A0"),
  livekit: fromSimple(siLivekit, "E8E8E8"),
  webrtc: fromSimple(siWebrtc, "7A7A7A"),
  postgresql: fromSimple(siPostgresql),
  mongodb: fromSimple(siMongodb),
  prisma: fromSimple(siPrisma, "5A67D8"),
  redis: fromSimple(siRedis),
  rabbitmq: fromSimple(siRabbitmq),
  bullmq: LOCAL.bullmq,
  docker: fromSimple(siDocker),
  "docker swarm": fromSimple(siDocker),
  traefik: fromSimple(siTraefikproxy),
  kubernetes: fromSimple(siKubernetes),
  helm: fromSimple(siHelm),
  "github actions": fromSimple(siGithubactions),
  ghcr: fromSimple(siGithub, "EDEDED"),
  "aws s3": LOCAL.aws,
  cloudflare: fromSimple(siCloudflare),
  "cloudflare r2": fromSimple(siCloudflare),
  minio: fromSimple(siMinio),
  angular: fromSimple(siAngular, "DD0031"),
  "angular ssr": fromSimple(siAngular, "DD0031"),
  react: fromSimple(siReact),
  "next.js": fromSimple(siNextdotjs, "EDEDED"),
  "tailwind css": fromSimple(siTailwindcss),
  "three.js": fromSimple(siThreedotjs, "EDEDED"),
  vite: fromSimple(siVite),
  blender: fromSimple(siBlender),
  express: fromSimple(siExpress, "EDEDED"),
  "react router": fromSimple(siReactrouter),
  mediapipe: fromSimple(siMediapipe),
  vitest: fromSimple(siVitest),
  pnpm: fromSimple(siPnpm),
  "whatsapp (baileys)": fromSimple(siWhatsapp),
  baileys: fromSimple(siWhatsapp),
  openai: LOCAL.openai,
  asaas: LOCAL.asaas,
  zod: fromSimple(siZod),
  pino: fromSimple(siPino),
  sentry: fromSimple(siSentry),
  resend: fromSimple(siResend),
  supabase: fromSimple(siSupabase),
  biome: fromSimple(siBiome),
}

/**
 * Resolve ícone de marca para um rótulo de stack (PT/EN).
 * Retorna null para itens genéricos sem logo oficial.
 */
export function resolveTechIcon(label: string): TechIcon | null {
  const key = label.trim().toLowerCase()
  return BY_KEY[key] ?? null
}
