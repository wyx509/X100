import type { Collection, Photo } from "./types"

// Collection format mapping
const collectionFormats: Record<string, string> = {
  'bali': 'jpeg',
  'morocco': 'jpg',
  'taishan': 'jpg',
  'tokyo': 'jpg',
  'new-zealand': 'jpg',
  'iceland': 'jpg',
  'urban-portraits': 'jpg'
} as const

// Collection folder name mapping (for case sensitivity)
const collectionFolders: Record<string, string> = {
  'bali': 'Bali',
  'morocco': 'Morocco',
  'taishan': 'Taishan',
  'tokyo': 'Tokyo',
  'new-zealand': 'new zealand',
  'iceland': 'Iceland',
  'urban-portraits': 'Urban Portraits'
} as const

// Collection image counts and formats
const collectionImages: Record<string, { count: number; formats: string[] }> = {
  'bali': { 
    count: 16,
    formats: ['jpeg', 'jpg']
  },
  'morocco': { 
    count: 21,
    formats: ['jpg']
  },
  'taishan': { 
    count: 2,
    formats: ['jpg']
  },
  'tokyo': { 
    count: 20,
    formats: ['jpg']
  },
  'new-zealand': { 
    count: 18,
    formats: ['jpg']
  },
  'iceland': { 
    count: 14,
    formats: ['jpg']
  },
  'urban-portraits': { 
    count: 16,
    formats: ['jpg']
  }
} as const

// Common metadata for photos
const defaultMetadata = {
  camera: "Sony Alpha A7 IV",
  lens: "24-70mm f/2.8",
  aperture: "f/8.0",
  shutterSpeed: "1/250",
  iso: "100",
  focalLength: "35mm",
  takenAt: new Date().toISOString().split("T")[0],
} as const

// Aspect ratios for different image types
const aspectRatios = [
  { width: 1800, height: 1200 }, // 3:2
  { width: 1800, height: 1350 }, // 4:3
  { width: 1800, height: 1080 }, // 16:9
  { width: 1200, height: 1800 }, // 2:3 (portrait)
] as const

// Function to get images for a collection (optional featured indexes are marked as featured)
function getCollectionImages(collectionSlug: string, featuredIndexes: number[] = []): Photo[] {
  // Get the proper folder name from our mapping instead of generating it
  const folderName = collectionFolders[collectionSlug]
  if (!folderName) return []

  const collectionInfo = collectionImages[collectionSlug]
  if (!collectionInfo) return []
  
  return Array.from({ length: collectionInfo.count }, (_, i) => {
    const index = i + 1
    const format = collectionSlug === 'bali' && index >= 10 && index <= 15 ? 'jpg' : collectionFormats[collectionSlug]
    const imagePath = `/${folderName}/${collectionSlug}-${index}.${format}`
    const dimensions = aspectRatios[index % aspectRatios.length]

    return {
      id: `${collectionSlug}-${index}`,
      src: imagePath,
      width: dimensions.width,
      height: dimensions.height,
      alt: `${collectionSlug} image ${index}`,
      metadata: defaultMetadata,
      featured: featuredIndexes.includes(index),
    }
  })
}

// Function to get cover image path
function getCoverImagePath(folderName: string): string {
  const collectionSlug = folderName.toLowerCase().replace(' ', '-')
  const format = collectionFormats[collectionSlug] || 'jpg'
  return `/${folderName}/cover.${format}`
}

// Collections data
const collections: Collection[] = [
  {
    id: "7",
    slug: "taishan",
    title: "泰山·五岳之首",
    description: "泰山日出云海与玉皇顶风光",
    fullDescription:
      "五岳之首的泰山，以\"会当凌绝顶，一览众山小\"的雄浑气魄闻名于世。这组精选照片记录了泰山最动人的两个瞬间：十八盘天阶尽头南天门迎来金色日出、云海翻腾的玉皇顶晚霞。登泰山而小天下，此中意境尽在画中。",
    coverImage: getCoverImagePath("Taishan"),
    tags: ["山岳", "日出", "云海"],
    featured: true,
    photos: getCollectionImages("taishan"),
  },
  {
    id: "1",
    slug: "new-zealand",
    title: "天子山·云海峰林",
    description: "天子山日出时分的云海与石英砂岩峰林",
    fullDescription:
      "天子山是张家界峰林景观的精华所在。清晨时分，云海在千姿百态的石柱峰林间翻涌流淌，金色晨光洒落在层峦叠嶂之上，宛如一幅流动的水墨长卷。这一组照片记录了张家界最壮丽的日出时刻。",
    coverImage: getCoverImagePath("new zealand"),
    tags: ["自然", "风光", "峰林"],
    featured: true,
    photos: getCollectionImages("new-zealand", [0, 1]),
  },
  {
    id: "2",
    slug: "tokyo",
    title: "天门山·天门洞",
    description: "天门山的天然洞穴与天梯奇观",
    fullDescription:
      "天门山古称嵩梁山，其海拔千米绝壁之上豁然洞开一扇巨大天门，999 级天梯蜿蜒而上直通洞底。这组照片呈现了天门洞的雄奇、玻璃栈道的惊险与山间云雾的变幻，展示了大自然鬼斧神工与人文工程的完美结合。",
    coverImage: getCoverImagePath("Tokyo"),
    tags: ["山岳", "奇观", "建筑"],
    featured: true,
    photos: getCollectionImages("tokyo"),
  },
  {
    id: "3",
    slug: "bali",
    title: "金鞭溪·峡谷森林",
    description: "金鞭溪的清溪、密林与峡谷风光",
    fullDescription:
      "金鞭溪被誉为\"世界最美峡谷\"之一，溪水清澈见底，穿行于峰林幽谷之间。两岸古木参天、绿意盎然，行走其间如入画廊。这组照片记录了溪流、森林与远处石柱峰林交织的原始野趣。",
    coverImage: getCoverImagePath("Bali"),
    tags: ["溪流", "森林", "自然"],
    featured: true,
    photos: getCollectionImages("bali"),
  },
  {
    id: "4",
    slug: "iceland",
    title: "武陵源·雪雾冬韵",
    description: "雪后峰林、雾凇冰挂的冬日奇景",
    fullDescription:
      "冬季的武陵源自有一番静谧之美。瑞雪过后，石英砂岩石柱披上银装，雾凇冰挂点缀枝头，云雾在雪峰之间缓缓流动。这组照片捕捉了张家界少有人见的冰雪面容，清冷而壮美。",
    coverImage: getCoverImagePath("Iceland"),
    tags: ["自然", "风光", "冬雪"],
    featured: false,
    photos: getCollectionImages("iceland"),
  },
  {
    id: "5",
    slug: "morocco",
    title: "黄石寨·日落晚霞",
    description: "黄石寨日落时分的峰林剪影与晚霞",
    fullDescription:
      "\"不上黄石寨，枉到张家界。\"黄石寨观景台是俯瞰峰林全景的绝佳位置。日落时分，橙红色晚霞染透天际，层峦叠嶂化作剪影，云海在山间沉浮。这组照片展现了张家界一天中最辉煌的时刻。",
    coverImage: getCoverImagePath("Morocco"),
    tags: ["风光", "日落", "峰林"],
    featured: false,
    photos: getCollectionImages("morocco"),
  },
  {
    id: "6",
    slug: "urban-portraits",
    title: "宝峰湖·高峡平湖",
    description: "宝峰湖的碧水青山与湖光倒影",
    fullDescription:
      "宝峰湖是镶嵌在张家界峰林间的一汪碧水，湖面如镜，倒映着青翠峰峦与悠悠白云。泛舟湖上，山移水转，人在画中。这组照片以竖构图呈现了高峡平湖的灵秀与宁静。",
    coverImage: getCoverImagePath("Urban Portraits"),
    tags: ["湖泊", "风光", "倒影"],
    featured: false,
    photos: getCollectionImages("urban-portraits"),
  },
]

// Export functions
export const getAllCollections = (): Collection[] => collections
export const getFeaturedCollections = (): Collection[] => collections.filter(collection => collection.featured)
export const getCollection = (slug: string): Collection | undefined => collections.find(collection => collection.slug === slug)
export const getAllTags = (): string[] => Array.from(new Set(collections.flatMap(collection => collection.tags)))
