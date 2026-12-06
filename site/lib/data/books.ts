/** Books I have read, for the shelf on the About page. Covers are from Open Library
 *  (covers.openlibrary.org); spine colors are sampled from each cover's left edge; spine
 *  widths roughly follow page counts. The Translator of Desires has no cover there, so it is
 *  typeset. */
export type ShelfBook = { slug: string; title: string; author: string; spine: number; ratio: number; color: string; text: string; cover?: string }

export const books: ShelfBook[] = [
  {
    slug: "dune",
    title: "Dune",
    author: "Frank Herbert",
    spine: 50,
    cover: "/images/books/dune.webp",
    ratio: 1.511,
    color: "#8d692f",
    text: "#ffffff"
  },
  {
    slug: "dune-messiah",
    title: "Dune Messiah",
    author: "Frank Herbert",
    spine: 28,
    cover: "/images/books/dune-messiah.webp",
    ratio: 1.792,
    color: "#2b3d54",
    text: "#ffffff"
  },
  {
    slug: "little-prince",
    title: "The Little Prince",
    author: "Antoine de Saint-Exupéry",
    spine: 16,
    cover: "/images/books/little-prince.webp",
    ratio: 1.24,
    color: "#4d679d",
    text: "#ffffff"
  },
  {
    slug: "flow",
    title: "Flow: The Psychology of Optimal Experience",
    author: "Mihaly Csikszentmihalyi",
    spine: 28,
    cover: "/images/books/flow.webp",
    ratio: 1.603,
    color: "#d0deda",
    text: "#1b1b1b"
  },
  {
    slug: "creativity",
    title: "Creativity: Flow and the Psychology of Discovery and Invention",
    author: "Mihaly Csikszentmihalyi",
    spine: 38,
    cover: "/images/books/creativity.webp",
    ratio: 1.542,
    color: "#bec0c8",
    text: "#1b1b1b"
  },
  {
    slug: "normal-people",
    title: "Normal People",
    author: "Sally Rooney",
    spine: 24,
    cover: "/images/books/normal-people.webp",
    ratio: 1.511,
    color: "#769b81",
    text: "#ffffff"
  },
  {
    slug: "metamorphosis",
    title: "The Metamorphosis",
    author: "Franz Kafka",
    spine: 16,
    cover: "/images/books/metamorphosis.webp",
    ratio: 1.502,
    color: "#8b745a",
    text: "#ffffff"
  },
  {
    slug: "stranger",
    title: "The Stranger",
    author: "Albert Camus",
    spine: 16,
    cover: "/images/books/stranger.webp",
    ratio: 1.587,
    color: "#2f3445",
    text: "#ffffff"
  },
  {
    slug: "sisyphus",
    title: "The Myth of Sisyphus",
    author: "Albert Camus",
    spine: 18,
    cover: "/images/books/sisyphus.webp",
    ratio: 1.567,
    color: "#6f7a5f",
    text: "#ffffff"
  },
  {
    slug: "plague",
    title: "The Plague",
    author: "Albert Camus",
    spine: 26,
    cover: "/images/books/plague.webp",
    ratio: 1.553,
    color: "#646061",
    text: "#ffffff"
  },
  {
    slug: "crime-punishment",
    title: "Crime and Punishment",
    author: "Fyodor Dostoevsky",
    spine: 45,
    cover: "/images/books/crime-punishment.webp",
    ratio: 1.672,
    color: "#d0b79e",
    text: "#1b1b1b"
  },
  {
    slug: "grit",
    title: "Grit",
    author: "Angela Duckworth",
    spine: 29,
    cover: "/images/books/grit.webp",
    ratio: 1.511,
    color: "#dfd1d2",
    text: "#1b1b1b"
  },
  {
    slug: "rise-of-superman",
    title: "The Rise of Superman",
    author: "Steven Kotler",
    spine: 21,
    cover: "/images/books/rise-of-superman.webp",
    ratio: 1.548,
    color: "#3b3840",
    text: "#ffffff"
  },
  {
    slug: "future-faster",
    title: "The Future Is Faster Than You Think",
    author: "Peter H. Diamandis and Steven Kotler",
    spine: 32,
    cover: "/images/books/future-faster.webp",
    ratio: 1.508,
    color: "#222221",
    text: "#ffffff"
  },
  {
    slug: "abundance",
    title: "Abundance",
    author: "Peter H. Diamandis and Steven Kotler",
    spine: 33,
    cover: "/images/books/abundance.webp",
    ratio: 1.466,
    color: "#989799",
    text: "#ffffff"
  },
  {
    slug: "bold",
    title: "Bold",
    author: "Peter H. Diamandis and Steven Kotler",
    spine: 28,
    cover: "/images/books/bold.webp",
    ratio: 1.509,
    color: "#7e7a67",
    text: "#ffffff"
  },
  {
    slug: "art-of-impossible",
    title: "The Art of Impossible",
    author: "Steven Kotler",
    spine: 27,
    cover: "/images/books/art-of-impossible.webp",
    ratio: 1.509,
    color: "#3a3126",
    text: "#ffffff"
  },
  {
    slug: "sapiens",
    title: "Sapiens",
    author: "Yuval Noah Harari",
    spine: 39,
    cover: "/images/books/sapiens.webp",
    ratio: 1.534,
    color: "#f5eae7",
    text: "#1b1b1b"
  },
  {
    slug: "homo-deus",
    title: "Homo Deus",
    author: "Yuval Noah Harari",
    spine: 39,
    cover: "/images/books/homo-deus.webp",
    ratio: 1.52,
    color: "#443b3d",
    text: "#ffffff"
  },
  {
    slug: "21-lessons",
    title: "21 Lessons for the 21st Century",
    author: "Yuval Noah Harari",
    spine: 33,
    cover: "/images/books/21-lessons.webp",
    ratio: 1.553,
    color: "#f4edd2",
    text: "#1b1b1b"
  },
  {
    slug: "autobiography-yogi",
    title: "Autobiography of a Yogi",
    author: "Paramahansa Yogananda",
    spine: 43,
    cover: "/images/books/autobiography-yogi.webp",
    ratio: 1.502,
    color: "#788aa4",
    text: "#ffffff"
  },
  {
    slug: "himalayan-master",
    title: "Apprenticed to a Himalayan Master",
    author: "Sri M",
    spine: 32,
    cover: "/images/books/himalayan-master.webp",
    ratio: 1.548,
    color: "#52565f",
    text: "#ffffff"
  },
  {
    slug: "ultralearning",
    title: "Ultralearning",
    author: "Scott H. Young",
    spine: 25,
    cover: "/images/books/ultralearning.webp",
    ratio: 1.567,
    color: "#e2ac28",
    text: "#1b1b1b"
  },
  {
    slug: "deep-work",
    title: "Deep Work",
    author: "Cal Newport",
    spine: 25,
    cover: "/images/books/deep-work.webp",
    ratio: 1.511,
    color: "#8a7516",
    text: "#ffffff"
  },
  {
    slug: "digital-minimalism",
    title: "Digital Minimalism",
    author: "Cal Newport",
    spine: 25,
    cover: "/images/books/digital-minimalism.webp",
    ratio: 1.511,
    color: "#e8d67b",
    text: "#1b1b1b"
  },
  {
    slug: "when",
    title: "When",
    author: "Daniel H. Pink",
    spine: 23,
    cover: "/images/books/when.webp",
    ratio: 1.511,
    color: "#e2da98",
    text: "#1b1b1b"
  },
  {
    slug: "breath",
    title: "Breath",
    author: "James Nestor",
    spine: 25,
    cover: "/images/books/breath.webp",
    ratio: 1.511,
    color: "#eedf0a",
    text: "#1b1b1b"
  },
  {
    slug: "indistractable",
    title: "Indistractable",
    author: "Nir Eyal",
    spine: 25,
    cover: "/images/books/indistractable.webp",
    ratio: 1.498,
    color: "#f3e726",
    text: "#1b1b1b"
  },
  {
    slug: "translator-of-desires",
    title: "The Translator of Desires",
    author: "Ibn ʿArabi",
    spine: 28,
    ratio: 1.5,
    color: "#7a2e2a",
    text: "#f6eee3"
  },
  {
    slug: "atomic-habits",
    title: "Atomic Habits",
    author: "James Clear",
    spine: 27,
    cover: "/images/books/atomic-habits.webp",
    ratio: 1.355,
    color: "#dfd3ca",
    text: "#1b1b1b"
  },
  {
    slug: "start-with-why",
    title: "Start with Why",
    author: "Simon Sinek",
    spine: 21,
    cover: "/images/books/start-with-why.webp",
    ratio: 1.333,
    color: "#e7a89e",
    text: "#1b1b1b"
  },
  {
    slug: "ikigai",
    title: "Ikigai",
    author: "Héctor García and Francesc Miralles",
    spine: 17,
    cover: "/images/books/ikigai.webp",
    ratio: 1.416,
    color: "#9bc7d5",
    text: "#1b1b1b"
  },
  {
    slug: "originals",
    title: "Originals",
    author: "Adam Grant",
    spine: 28,
    cover: "/images/books/originals.webp",
    ratio: 1.543,
    color: "#eadfd8",
    text: "#1b1b1b"
  }
]
