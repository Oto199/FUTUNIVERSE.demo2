import { Product, PlayerInfo, TeamInfo, BlogPost } from "../types";

export const INITIAL_TEAMS: TeamInfo[] = [
  {
    "slug": "argentina",
    "nameKa": "არგენტინა",
    "descriptionEn": "World Champion Argentina striker — Julián Álvarez.",
    "nameEn": "Argentina",
    "descriptionKa": "მსოფლიო ჩემპიონი არგენტინელი თავდამსხმელი — ხულიან ალვარესი.",
    "flagEmoji": "🇦🇷",
    "heroImage": "/img/catalog/7d13d43a6f0c.webp"
  },
  {
    "slug": "brazil",
    "flagEmoji": "🇧🇷",
    "heroImage": "/img/catalog/759730f71d62.webp",
    "nameKa": "ბრაზილია",
    "descriptionEn": "Five-time World Champions — Ronaldinho 2002 legendary retro kit.",
    "descriptionKa": "ხუთგზის მსოფლიო ჩემპიონი — რონალდინიოს 2002 წლის ლეგენდარული მაისური.",
    "nameEn": "Brazil"
  },
  {
    "slug": "colombia",
    "nameKa": "კოლუმბია",
    "descriptionEn": "Liverpool and Colombia winger — Luis Díaz.",
    "nameEn": "Colombia",
    "descriptionKa": "ლივერპულისა და კოლუმბიის შემტევი — ლუის დიაზი.",
    "flagEmoji": "🇨🇴",
    "heroImage": "/img/catalog/f61bc13f893a.webp"
  },
  {
    "slug": "england",
    "nameEn": "England",
    "descriptionKa": "ინგლისისა და მანჩესტერ იუნაიტედის ახალი თაობა — კობი მეინუ.",
    "descriptionEn": "England and Manchester United star — Kobbie Mainoo.",
    "nameKa": "ინგლისი",
    "flagEmoji": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "heroImage": "/img/catalog/1fe96a2f877b.webp"
  },
  {
    "slug": "france",
    "descriptionEn": "France 2006 iconic retro jersey — Zinedine Zidane.",
    "nameKa": "საფრანგეთი",
    "flagEmoji": "🇫🇷",
    "heroImage": "/img/catalog/945b8bda82db.webp",
    "nameEn": "France",
    "descriptionKa": "საფრანგეთის 2006 წლის ისტორიული რეტრო მაისური — ზინედინ ზიდანი."
  },
  {
    "slug": "germany",
    "descriptionEn": "German stars — Florian Wirtz player version kit.",
    "nameKa": "გერმანია",
    "flagEmoji": "🇩🇪",
    "heroImage": "/img/catalog/102f9ec62ebf.webp",
    "descriptionKa": "გერმანიის ნაკრებისა და ბაიერ ლევერკუზენის ვარსკვლავები — ფლორიან ვირცი.",
    "nameEn": "Germany"
  },
  {
    "slug": "portugal",
    "nameKa": "პორტუგალია",
    "descriptionEn": "Portugal and Manchester United captain — Bruno Fernandes.",
    "flagEmoji": "🇵🇹",
    "heroImage": "/img/catalog/8666ba42be4e.webp",
    "nameEn": "Portugal",
    "descriptionKa": "პორტუგალიისა და მანჩესტერ იუნაიტედის კაპიტანი — ბრუნო ფერნანდეში."
  },
  {
    "slug": "uruguay",
    "nameEn": "Uruguay",
    "flagEmoji": "🇺🇾",
    "heroImage": "/img/catalog/43a80297981e.webp",
    "descriptionKa": "რეალ მადრიდისა და ურუგვაის ლიდერი — ფედერიკო ვალვერდე.",
    "descriptionEn": "Real Madrid and Uruguay midfield powerhouse — Federico Valverde.",
    "nameKa": "ურუგვაი"
  }
];

export const INITIAL_PLAYERS: PlayerInfo[] = [
  {
    "slug": "alvarez",
    "teamKa": "არგენტინა / ატლეტიკო მადრიდი",
    "bioEn": "Julián Álvarez — World Champion striker. Fan Version available in size L.",
    "image": "/img/catalog/7d13d43a6f0c.webp",
    "teamSlug": "argentina",
    "position": "თავდამსხმელი",
    "nameKa": "ხულიან ალვარესი",
    "bioKa": "ხულიან ალვარესი — მსოფლიო ჩემპიონი არგენტინელი თავდამსხმელი. ხელმისაწვდომია ფან ვერსია (Fan Version) L ზომაში.",
    "teamEn": "Argentina / Atletico Madrid",
    "nameEn": "Julián Álvarez",
    "wc26Role": "💛 Fan Version — 49₾ (ზომა: L)",
    "number": 19
  },
  {
    "slug": "brunof",
    "image": "/img/catalog/8666ba42be4e.webp",
    "teamKa": "პორტუგალია / მანჩესტერ იუნაიტედი",
    "bioEn": "Bruno Fernandes — Portugal captain. Fan Version available in size L at 49 GEL.",
    "wc26Role": "💛 Fan Version — 49₾ (ზომა: L)",
    "nameKa": "ბრუნო ფერნანდეში",
    "bioKa": "ბრუნო ფერნანდეში — პორტუგალიის ნაკრებისა და იუნაიტედის კაპიტანი. ხელმისაწვდომია ფან ვერსია (Fan Version) L ზომაში 49₾-ად.",
    "teamEn": "Portugal / Manchester United",
    "nameEn": "Bruno Fernandes",
    "teamSlug": "portugal",
    "number": 8,
    "position": "პლეიმეიკერი"
  },
  {
    "slug": "diaz",
    "teamEn": "Colombia / Liverpool",
    "nameKa": "ლუის დიაზი",
    "number": 7,
    "teamSlug": "colombia",
    "bioEn": "Luis Díaz — Liverpool & Colombia electric winger. Fan Version available in size XL at 49 GEL.",
    "position": "გარემარბი",
    "nameEn": "Luis Díaz",
    "image": "/img/catalog/f61bc13f893a.webp",
    "teamKa": "კოლუმბია / ლივერპული",
    "wc26Role": "💛 Fan Version — 49₾ (ზომა: XL)",
    "bioKa": "ლუის დიაზი — ლივერპულისა და კოლუმბიის ელვისებური ფლანგელი. ხელმისაწვდომია ფან ვერსია (Fan Version) XL ზომაში 49₾-ად."
  },
  {
    "slug": "mainoo",
    "teamSlug": "england",
    "position": "ნახევარმცველი",
    "bioKa": "კობი მეინუ — ინგლისური ფეხბურთისა და მანჩესტერ იუნაიტედის აღმოჩენა. ხელმისაწვდომია ფან ვერსია (Fan Version) L ზომაში 49₾-ად.",
    "teamKa": "ინგლისი / მანჩესტერ იუნაიტედი",
    "wc26Role": "💛 Fan Version — 49₾ (ზომა: L)",
    "number": 26,
    "nameEn": "Kobbie Mainoo",
    "teamEn": "England / Manchester United",
    "image": "/img/catalog/1fe96a2f877b.webp",
    "bioEn": "Kobbie Mainoo — Manchester United star. Fan Version available in size L at 49 GEL.",
    "nameKa": "კობი მეინუ"
  },
  {
    "slug": "mbappe",
    "bioEn": "Kylian Mbappé — France 2018 World Cup Champions jersey. Available in size XL.",
    "nameKa": "კილიან მბაპე",
    "image": "/img/catalog/a14a9c005359.webp",
    "teamEn": "France",
    "teamSlug": "france",
    "nameEn": "Kylian Mbappé",
    "position": "თავდამსხმელი",
    "number": 10,
    "teamKa": "საფრანგეთი",
    "bioKa": "კილიან მბაპე — საფრანგეთის 2018 წლის მსოფლიო ჩემპიონატის ოქროს მაისური. ხელმისაწვდომია XL ზომაში.",
    "wc26Role": "⭐ Player / Retro — 59₾ (ზომა: XL)"
  },
  {
    "slug": "ronaldinho",
    "bioKa": "რონალდინიო (Ronaldinho Gaucho) — მსოფლიო ფეხბურთის ჯადოქარი. ბრაზილიის 2002 წლის მსოფლიო ჩემპიონატის საკულტო რეტრო მაისური. ხელმისაწვდომია L და XL ზომებში.",
    "wc26Role": "⭐ Player / Retro — 59₾ (ზომები: L, XL)",
    "teamKa": "ბრაზილია",
    "number": 11,
    "nameEn": "Ronaldinho",
    "teamEn": "Brazil",
    "image": "/img/catalog/759730f71d62.webp",
    "position": "ლეგენდარული შემტევი",
    "bioEn": "Ronaldinho Gaucho — The magician of football. Iconic Brazil 2002 World Cup champion retro jersey. Available in sizes L and XL.",
    "teamSlug": "brazil",
    "nameKa": "რონალდინიო"
  },
  {
    "slug": "valverde",
    "teamKa": "ურუგვაი / რეალ მადრიდი",
    "bioEn": "Federico Valverde — Real Madrid superstar. Player Version available in size L.",
    "image": "/img/catalog/43a80297981e.webp",
    "teamSlug": "uruguay",
    "position": "ცენტრალური ნახევარმცველი",
    "teamEn": "Uruguay / Real Madrid",
    "nameKa": "ფედერიკო ვალვერდე",
    "number": 8,
    "wc26Role": "მოთამაშის ვერსია (Player Version) — 67₾ (ზომა: L)",
    "nameEn": "Federico Valverde",
    "bioKa": "ფედერიკო ვალვერდე — რეალ მადრიდისა და ურუგვაის ენერგიული ლიდერი. ხელმისაწვდომია მოთამაშის ვერსია (Player Version) L ზომაში."
  },
  {
    "slug": "wirtz",
    "teamEn": "Germany / Bayer Leverkusen",
    "nameKa": "ფლორიან ვირცი",
    "image": "/img/catalog/102f9ec62ebf.webp",
    "number": 10,
    "wc26Role": "💛 Fan Version / Sale — 49₾ (ზომა: L)",
    "nameEn": "Florian Wirtz",
    "bioEn": "Florian Wirtz — German genius. Available in size L at 49 GEL for Black Friday (Nov 27–30).",
    "teamKa": "გერმანია / ბაიერ ლევერკუზენი",
    "bioKa": "ფლორიან ვირცი — გერმანული და ევროპული ფეხბურთის მთავარი შემოქმედი. ხელმისაწვდომია 49₾-ად Black Friday აქციაში (27–30 ნოემბერი) L ზომაში.",
    "teamSlug": "germany",
    "position": "შემტევი ნახევარმცველი"
  },
  {
    "slug": "zidane",
    "wc26Role": "⭐ რეტრო ვერსია — 59₾ (ზომები: M, L, XL)",
    "bioKa": "ზინედინ ზიდანი ✨ — საფრანგეთის 1998 და 2006 წლების მსოფლიო ჩემპიონატის ლეგენდარული რეტრო მაისურები. ხელმისაწვდომია M, L და XL ზომებში.",
    "teamKa": "საფრანგეთი",
    "bioEn": "Zinedine Zidane ✨ — Iconic France 1998 and 2006 World Cup Retro jerseys. Available in M, L, XL sizes.",
    "teamSlug": "france",
    "nameEn": "Zinedine Zidane",
    "position": "ლეგენდარული პლეიმეიკერი",
    "number": 10,
    "image": "/img/catalog/945b8bda82db.webp",
    "nameKa": "ზინედინ ზიდანი",
    "teamEn": "France"
  }
];

export const INITIAL_PRODUCTS: Product[] = [
  {
    "tags": [
      "Official",
      "National Jersey",
      "Argentina",
      "Black Friday",
      "Sale"
    ],
    "nationalTeamKa": "არგენტინა",
    "number": 19,
    "isWc26": true,
    "titleKa": "ხულიან ალვარესი (Julián Álvarez) — Argentina 2026 World Cup Jersey",
    "playerKa": "ხულიან ალვარესი",
    "descriptionEn": "🔥 Julián Álvarez #19 — Argentina 2026 World Cup Fan Version | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size L.",
    "id": "prod-alvarez-argentina",
    "releaseYear": 2026,
    "titleEn": "Julián Álvarez — Argentina 2026 World Cup Jersey",
    "sizes": [
      "L"
    ],
    "kitType": "Fan Version",
    "teamSlug": "argentina",
    "originalPrice": 57,
    "isFeatured": true,
    "inStock": true,
    "playerSlug": "alvarez",
    "nationalTeamEn": "Argentina",
    "price": 49,
    "descriptionKa": "🔥 Julián Álvarez #19 — არგენტინის 2026 World Cup ფან ვერსია | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 L.",
    "category": "Jersey",
    "playerEn": "Julián Álvarez",
    "images": [
      "/img/catalog/7d13d43a6f0c.webp",
      "/img/catalog/316c5630b2dd.webp"
    ],
    "imageFront": "/img/catalog/7d13d43a6f0c.webp",
    "isNiche": false,
    "imageBack": "/img/catalog/316c5630b2dd.webp",
    "teamCategory": "nation"
  },
  {
    "teamSlug": "portugal",
    "originalPrice": 55,
    "sizes": [
      "L"
    ],
    "nationalTeamKa": "პორტუგალია",
    "descriptionEn": "🇵🇹 Bruno Fernandes Portugal 2026 (Fan Version) | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size: L.",
    "isNiche": false,
    "imageBack": "/img/catalog/9e878bf26ebe.webp",
    "inStock": true,
    "tags": [
      "Official",
      "National Jersey",
      "Portugal",
      "Black Friday",
      "Sale"
    ],
    "playerKa": "ბრუნო ფერნანდეში",
    "number": 8,
    "isWc26": true,
    "teamCategory": "nation",
    "images": [
      "/img/catalog/8666ba42be4e.webp",
      "/img/catalog/9e878bf26ebe.webp"
    ],
    "titleEn": "Bruno Fernandes — Portugal 2026 World Cup",
    "playerEn": "Bruno Fernandes",
    "kitType": "Fan Version",
    "nationalTeamEn": "Portugal",
    "releaseYear": 2026,
    "imageFront": "/img/catalog/8666ba42be4e.webp",
    "id": "prod-bruno-portugal",
    "playerSlug": "brunof",
    "category": "Jersey",
    "isFeatured": true,
    "price": 49,
    "titleKa": "ბრუნო ფერნანდეში (Bruno Fernandes) — Portugal 2026",
    "descriptionKa": "🇵🇹 Bruno Fernandes Portugal 2026 (Fan Version) | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: L."
  },
  {
    "inStock": true,
    "teamCategory": "nation",
    "category": "Jersey",
    "isWc26": true,
    "number": 7,
    "imageFront": "/img/catalog/f61bc13f893a.webp",
    "imageBack": "/img/catalog/2f86e40a6702.webp",
    "playerSlug": "diaz",
    "isFeatured": true,
    "descriptionKa": "🇨🇴 Luis Diaz Colombia 2026 (Fan Version) | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: XL.",
    "isNiche": false,
    "price": 49,
    "playerEn": "Luis Díaz",
    "id": "prod-diaz-colombia-2026",
    "nationalTeamKa": "კოლუმბია",
    "releaseYear": 2026,
    "descriptionEn": "🇨🇴 Luis Diaz Colombia 2026 (Fan Version) | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size: XL.",
    "playerKa": "ლუის დიაზი",
    "originalPrice": 55,
    "sizes": [
      "XL"
    ],
    "titleKa": "ლუის დიაზი (Luis Díaz) — Colombia 2026 World Cup",
    "images": [
      "/img/catalog/f61bc13f893a.webp",
      "/img/catalog/2f86e40a6702.webp"
    ],
    "nationalTeamEn": "Colombia",
    "teamSlug": "colombia",
    "titleEn": "Luis Díaz — Colombia 2026 World Cup",
    "tags": [
      "Official",
      "National Jersey",
      "Colombia",
      "Black Friday",
      "Sale"
    ],
    "kitType": "Fan Version"
  },
  {
    "descriptionEn": "🔥 Toni Kroos #8 — Real Madrid 2021/22 UCL Final Jersey | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size L.",
    "titleEn": "Toni Kroos — Real Madrid 2021/22 UCL Final Jersey",
    "teamSlug": "real-madrid",
    "kitType": "UCL Final",
    "id": "prod-kroos-real-2022",
    "price": 49,
    "isWc26": false,
    "number": 8,
    "nationalTeamEn": "Real Madrid",
    "titleKa": "ტონი კროსი (Toni Kroos) — Real Madrid 2021/22 UCL Final Jersey",
    "playerKa": "ტონი კროსი",
    "sizes": [
      "L"
    ],
    "playerEn": "Toni Kroos",
    "playerSlug": "toni-kroos",
    "isFeatured": true,
    "teamCategory": "club",
    "images": [
      "/img/catalog/43a80297981e.webp",
      "/img/catalog/517347ef61ed.webp"
    ],
    "releaseYear": 2022,
    "tags": [
      "Official",
      "Club Jersey",
      "Real Madrid",
      "Black Friday",
      "Sale"
    ],
    "isNiche": true,
    "descriptionKa": "🔥 Toni Kroos #8 — Real Madrid 2021/22 UCL Final Jersey | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 L.",
    "imageBack": "/img/catalog/517347ef61ed.webp",
    "inStock": true,
    "nationalTeamKa": "რეალ მადრიდი",
    "imageFront": "/img/catalog/43a80297981e.webp",
    "category": "Jersey",
    "originalPrice": 75
  },
  {
    "imageBack": "/img/catalog/50ae3cd00e55.webp",
    "imageFront": "/img/catalog/1fe96a2f877b.webp",
    "nationalTeamEn": "England",
    "number": 26,
    "isWc26": true,
    "descriptionKa": "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Kobbie Mainoo England 2026 (Fan Version) | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: L.",
    "titleKa": "კობი მეინუ (Kobbie Mainoo) — England 2026 World Cup",
    "playerKa": "კობი მეინუ",
    "titleEn": "Kobbie Mainoo — England 2026 World Cup",
    "teamSlug": "england",
    "kitType": "Fan Version",
    "isFeatured": true,
    "playerSlug": "mainoo",
    "sizes": [
      "L"
    ],
    "inStock": true,
    "tags": [
      "Official",
      "National Jersey",
      "England",
      "Black Friday",
      "Sale"
    ],
    "teamCategory": "nation",
    "id": "prod-mainoo-england",
    "nationalTeamKa": "ინგლისი",
    "releaseYear": 2026,
    "price": 49,
    "category": "Jersey",
    "playerEn": "Kobbie Mainoo",
    "images": [
      "/img/catalog/1fe96a2f877b.webp",
      "/img/catalog/50ae3cd00e55.webp"
    ],
    "originalPrice": 55,
    "isNiche": false,
    "descriptionEn": "🏴󠁧󠁢󠁥󠁮󠁧󠁿 Kobbie Mainoo England 2026 (Fan Version) | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size: L."
  },
  {
    "imageBack": "/img/catalog/717ab29542d9.webp",
    "playerKa": "კილიან მბაპე",
    "releaseYear": 2018,
    "inStock": true,
    "isNiche": true,
    "images": [
      "/img/catalog/a14a9c005359.webp",
      "/img/catalog/717ab29542d9.webp"
    ],
    "teamSlug": "france",
    "descriptionKa": "🇫🇷 Mbappé France 2018 World Cup Champions | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: XL.",
    "nationalTeamEn": "France",
    "sizes": [
      "XL"
    ],
    "tags": [
      "Official",
      "National Jersey",
      "France",
      "Black Friday",
      "Sale"
    ],
    "category": "Jersey",
    "titleKa": "კილიან მბაპე (Kylian Mbappé) — France 2018 World Cup Champions",
    "isWc26": false,
    "playerSlug": "mbappe",
    "number": 10,
    "price": 49,
    "isFeatured": true,
    "descriptionEn": "🇫🇷 Mbappé France 2018 World Cup Champions | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size: XL.",
    "kitType": "Retro",
    "id": "prod-mbappe-france-2018",
    "imageFront": "/img/catalog/a14a9c005359.webp",
    "teamCategory": "nation",
    "nationalTeamKa": "საფრანგეთი",
    "titleEn": "Kylian Mbappé — France 2018 World Cup Champions",
    "playerEn": "Kylian Mbappé",
    "originalPrice": 67
  },
  {
    "isWc26": false,
    "imageBack": "/img/catalog/a2aa88c4b523.webp",
    "number": 11,
    "playerSlug": "ronaldinho",
    "playerKa": "რონალდინიო",
    "inStock": true,
    "isFeatured": true,
    "descriptionKa": "🇧🇷 Ronaldinho Brazil 2002 World Cup Retro | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: L, XL.",
    "price": 49,
    "nationalTeamKa": "ბრაზილია",
    "releaseYear": 2002,
    "id": "prod-ronaldinho-brazil-2002",
    "teamSlug": "brazil",
    "isNiche": true,
    "imageFront": "/img/catalog/759730f71d62.webp",
    "nationalTeamEn": "Brazil",
    "category": "Jersey",
    "teamCategory": "nation",
    "titleKa": "რონალდინიო (Ronaldinho) — Brazil 2002 World Cup Retro",
    "tags": [
      "Official",
      "National Jersey",
      "Brazil",
      "Black Friday",
      "Sale"
    ],
    "titleEn": "Ronaldinho — Brazil 2002 World Cup Retro",
    "images": [
      "/img/catalog/759730f71d62.webp",
      "/img/catalog/a2aa88c4b523.webp"
    ],
    "sizes": [
      "L",
      "XL"
    ],
    "playerEn": "Ronaldinho",
    "kitType": "Retro",
    "descriptionEn": "🇧🇷 Ronaldinho Brazil 2002 World Cup Retro | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Sizes: L, XL.",
    "originalPrice": 67
  },
  {
    "sizes": [
      "XL"
    ],
    "titleKa": "კრიშტიანუ რონალდუ (Cristiano Ronaldo) — Manchester United 2007/08 Away Long Sleeve",
    "playerEn": "Cristiano Ronaldo",
    "playerSlug": "cristiano-ronaldo",
    "isFeatured": true,
    "category": "Jersey",
    "kitType": "Away Long Sleeve",
    "imageFront": "/img/catalog/c9fb60f0c1b5.webp",
    "descriptionKa": "🔥 Cristiano Ronaldo #7 — Manchester United 2007/08 Away Long Sleeve | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 XL.",
    "nationalTeamEn": "Manchester United",
    "tags": [
      "Official",
      "Club Jersey",
      "Manchester United",
      "Black Friday",
      "Sale"
    ],
    "isWc26": false,
    "number": 7,
    "titleEn": "Cristiano Ronaldo — Manchester United 2007/08 Away Long Sleeve",
    "imageBack": "/img/catalog/0d5dc12e70b9.webp",
    "images": [
      "/img/catalog/c9fb60f0c1b5.webp",
      "/img/catalog/0d5dc12e70b9.webp"
    ],
    "teamSlug": "manchester-united",
    "inStock": true,
    "releaseYear": 2008,
    "descriptionEn": "🔥 Cristiano Ronaldo #7 — Manchester United 2007/08 Away Long Sleeve | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size XL.",
    "price": 49,
    "isNiche": true,
    "playerKa": "კრიშტიანუ რონალდუ",
    "teamCategory": "club",
    "nationalTeamKa": "მანჩესტერ იუნაიტედი",
    "id": "prod-ronaldo-mufc-2007",
    "originalPrice": 75
  },
  {
    "kitType": "Home Fan Version",
    "isWc26": false,
    "number": 66,
    "titleEn": "Trent Alexander-Arnold — Liverpool Home Jersey",
    "imageBack": "/img/catalog/6d87be3fa90b.webp",
    "teamSlug": "liverpool",
    "descriptionEn": "🔥 Trent Alexander-Arnold #66 — Liverpool Home Kit (Fan Version) | 49 GEL (BLACK FRIDAY • Nov 27–30!).",
    "id": "prod-trent-liverpool",
    "releaseYear": 2026,
    "titleKa": "ტრენტ ალექსანდერ-არნოლდი (Trent Alexander-Arnold) — Liverpool Home Jersey",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "playerKa": "ტრენტ ალექსანდერ-არნოლდი",
    "nationalTeamEn": "Liverpool",
    "isNiche": false,
    "imageFront": "/img/catalog/113b4fbe1231.webp",
    "descriptionKa": "🔥 Trent Alexander-Arnold #66 — Liverpool Home Kit (Fan Version) | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!).",
    "teamCategory": "club",
    "playerEn": "Trent Alexander-Arnold",
    "price": 49,
    "tags": [
      "Official",
      "Club Jersey",
      "Liverpool",
      "Black Friday",
      "Sale"
    ],
    "images": [
      "/img/catalog/113b4fbe1231.webp",
      "/img/catalog/6d87be3fa90b.webp"
    ],
    "nationalTeamKa": "ლივერპული",
    "inStock": true,
    "isFeatured": true,
    "category": "Jersey",
    "playerSlug": "trent-alexander-arnold",
    "originalPrice": 55
  },
  {
    "playerEn": "Florian Wirtz",
    "imageFront": "/img/catalog/102f9ec62ebf.webp",
    "inStock": true,
    "id": "prod-wirtz-germany",
    "number": 10,
    "isWc26": true,
    "descriptionKa": "🇩🇪 Florian Wirtz Germany 2026 | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: L.",
    "nationalTeamEn": "Germany",
    "sizes": [
      "L"
    ],
    "isFeatured": true,
    "playerSlug": "wirtz",
    "isNiche": true,
    "category": "Jersey",
    "price": 49,
    "imageBack": "/img/catalog/8faeb45f87a3.webp",
    "releaseYear": 2026,
    "teamCategory": "nation",
    "teamSlug": "germany",
    "titleKa": "ფლორიან ვირცი (Florian Wirtz) — Germany 2026 World Cup",
    "tags": [
      "Official",
      "National Jersey",
      "Germany",
      "Black Friday",
      "Sale"
    ],
    "originalPrice": 67,
    "titleEn": "Florian Wirtz — Germany 2026 World Cup",
    "images": [
      "/img/catalog/102f9ec62ebf.webp",
      "/img/catalog/8faeb45f87a3.webp"
    ],
    "descriptionEn": "🇩🇪 Florian Wirtz Germany 2026 | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Size: L.",
    "kitType": "Fan Version",
    "nationalTeamKa": "გერმანია",
    "playerKa": "ფლორიან ვირცი"
  },
  {
    "isNiche": true,
    "teamSlug": "france",
    "nationalTeamKa": "საფრანგეთი",
    "number": 10,
    "id": "prod-zidane-2006",
    "isWc26": false,
    "playerKa": "ზინედინ ზიდანი",
    "tags": [
      "Official",
      "National Jersey",
      "France",
      "Black Friday",
      "Sale"
    ],
    "descriptionEn": "🇫🇷 Zidane France 2006 World Cup Retro | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Sizes: M, L, XL.",
    "price": 49,
    "inStock": true,
    "releaseYear": 2006,
    "teamCategory": "nation",
    "descriptionKa": "🇫🇷 Zidane France 2006 World Cup Retro | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: M, L, XL.",
    "kitType": "Retro",
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "playerSlug": "zidane",
    "isFeatured": true,
    "nationalTeamEn": "France",
    "playerEn": "Zinedine Zidane",
    "titleEn": "Zinedine Zidane — France 2006 World Cup Retro",
    "category": "Jersey",
    "imageBack": "/img/catalog/14690812ebca.webp",
    "images": [
      "/img/catalog/945b8bda82db.webp",
      "/img/catalog/14690812ebca.webp"
    ],
    "titleKa": "ზინედინ ზიდანი (Zinedine Zidane) — France 2006 World Cup Retro",
    "imageFront": "/img/catalog/945b8bda82db.webp",
    "originalPrice": 67
  },
  {
    "isNiche": true,
    "number": 10,
    "descriptionKa": "🇫🇷 Zidane France 1998 World Cup Final Retro | 💰 49₾ (BLACK FRIDAY • 27–30 ნოემბერი!) | 📏 ზომა: L, XL.",
    "isWc26": false,
    "imageFront": "/img/catalog/1ec35f0dc968.webp",
    "playerEn": "Zinedine Zidane",
    "category": "Jersey",
    "playerSlug": "zidane",
    "nationalTeamEn": "France",
    "isFeatured": true,
    "teamCategory": "nation",
    "inStock": true,
    "imageBack": "/img/catalog/ea6d71325b17.webp",
    "sizes": [
      "L",
      "XL"
    ],
    "kitType": "Retro",
    "tags": [
      "Official",
      "National Jersey",
      "France",
      "Black Friday",
      "Sale"
    ],
    "teamSlug": "france",
    "titleEn": "Zinedine Zidane — France 1998 World Cup Final Retro",
    "price": 49,
    "playerKa": "ზინედინ ზიდანი",
    "images": [
      "/img/catalog/1ec35f0dc968.webp",
      "/img/catalog/ea6d71325b17.webp",
      "/img/catalog/5fbaa9ed06c9.webp",
      "/img/catalog/b26d12630b80.webp"
    ],
    "releaseYear": 1998,
    "titleKa": "ზინედინ ზიდანი (Zinedine Zidane) — France 1998 World Cup Final Retro",
    "id": "prod-zidane-france-1998",
    "nationalTeamKa": "საფრანგეთი",
    "descriptionEn": "🇫🇷 Zidane France 1998 World Cup Final Retro | 49 GEL (BLACK FRIDAY • Nov 27–30!) | Sizes: L, XL.",
    "originalPrice": 67
  }
];

export const INITIAL_BLOG_POSTS: BlogPost[] = [
  {
    "slug": "2026-world-cup-jerseys-sale-49gel",
    "contentKa": "🎉 **სპეციალური ფასდაკლება მხოლოდ 2026 World Cup-ის მაისურებზე!**\n\nსაფეხბურთო სეზონის საპატივცემულოდ, FUT Universe-ის თბილისის ბიბლიოთეკაში აცხადებს სპეციალურ ფასდაკლებას: **2026 წლის მსოფლიო ჩემპიონატის (2026 World Cup) ყველა მაისური ხელმისაწვდომია 49₾-ად!**\n\n### 📍 რა მაისურები შედის 49₾-იან ფასდაკლებაში?\n* 🇩🇪 **Florian Wirtz — Germany 2026 World Cup** (Player Version) | 💰 **49₾** (ნაცვლად 67₾)\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo — England 2026 World Cup** (Fan Version) | 💰 **49₾** (ნაცვლად 55₾)\n* 🇵🇹 **Bruno Fernandes — Portugal 2026 World Cup** (Fan Version) | 💰 **49₾** (ნაცვლად 55₾)\n* 🇦🇷 **Julián Álvarez — Argentina 2026 World Cup** (Fan Version) | 💰 **49₾** (ნაცვლად 57₾)\n* 🇫🇷 **Zinedine Zidane #10 — France 2006 World Cup Retro** | 💰 **49₾** (M, L, XL ზომები)\n\nყველა მაისური რეალურად მარაგშია თბილისში, დამზადებულია უმაღლესი ხარისხის სუნთქვადი მასალით და ოფიციალური შრიფტებით!\n\n### 📲 როგორ შევუკვეთოთ?\nშესაკვეთად მოგვწერეთ Instagram-ზე (**@futt_universe**) ან Facebook Messenger-ში. თბილისში მოქმედებს იმავე დღის სწრაფი კურიერული მიწოდება!",
    "author": "FUT Universe Team",
    "coverImage": "/img/catalog/8521581c9ae4.webp",
    "titleEn": "🔥 2026 World Cup Jersey Sale — All 2026 World Cup Kits Now Only 49 GEL!",
    "publishDate": "2026-09-16",
    "readTime": "2 წუთი",
    "tags": [
      "World Cup 2026",
      "Sale",
      "49 GEL",
      "Jerseys",
      "Tbilisi"
    ],
    "contentEn": "🎉 **Special Sale On 2026 World Cup Jerseys Only!**\n\nAt FUT Universe Tbilisi, we are launching an exclusive promotion: **All 2026 World Cup national team kits are now priced at just 49 GEL!**\n\n### 📍 What Kits Are On Sale For 49 GEL?\n* 🇩🇪 **Florian Wirtz — Germany 2026 World Cup** (Player Version) | 💰 **49 GEL** (Was 67 GEL)\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo — England 2026 World Cup** (Fan Version) | 💰 **49 GEL** (Was 55 GEL)\n* 🇵🇹 **Bruno Fernandes — Portugal 2026 World Cup** (Fan Version) | 💰 **49 GEL** (Was 55 GEL)\n* 🇦🇷 **Julián Álvarez — Argentina 2026 World Cup** (Fan Version) | 💰 **49 GEL** (Was 57 GEL)\n* 🇫🇷 **Zinedine Zidane #10 — France 2006 World Cup Retro** | 💰 **49 GEL** (Sizes M, L, XL)\n\nAll jerseys are physically in-stock in Tbilisi, made with premium breathable polyester and official badges.\n\n### 📲 How to Order?\nDM us on Instagram (**@futt_universe**) or Facebook. Same-day local delivery across Tbilisi!",
    "relatedPlayerSlugs": [
      "wirtz",
      "mainoo",
      "brunof",
      "alvarez",
      "zidane"
    ],
    "excerptKa": "სპეციალური შეთავაზება FUT Universe-ის თბილისის ბიბლიოთეკაში: 2026 წლის მსოფლიო ჩემპიონატის ყველა ნაკრების მაისური (გერმანია, ინგლისი, პორტუგალია, არგენტინა) და ზიდანის 2006 რეტრო მაისური სულ რაღაც 49 ლარად!",
    "titleKa": "🔥 2026 World Cup-ის მაისურების დიდი ფასდაკლება — 2026 წლის მსოფლიო ჩემპიონატის ყველა მაისური 49₾-ად!",
    "excerptEn": "Exclusive deal at FUT Universe Tbilisi: All 2026 World Cup national team jerseys (Germany, England, Portugal, Argentina) and Zidane 2006 retro kit available for only 49 GEL!"
  },
  {
    "slug": "available-jerseys-tbilisi",
    "titleEn": "Exclusive Football Jerseys Available in Tbilisi — In Stock!",
    "coverImage": "/img/catalog/4f88fb44a075.jpg",
    "contentKa": "FUT Universe-ის თბილისის ბიბლიოთეკაში ხელმისაწვდომია შემდეგი ექსკლუზიური მაისურები:\n\n* **ფლორიან ვირცი** — Player Version (მოთამაშის ვერსია), 💰 67₾, 📏 ზომა: L\n* **კობი მეინუ** — Fan Version (ფან ვერსია), 💰 55₾, 📏 ზომა: L\n* **ბრუნო ფერნანდეში** — Fan Version (ფან ვერსია), 💰 55₾, 📏 ზომა: L\n* **ხულიან ალვარესი** — Fan Version (ფან ვერსია), 💰 55₾, 📏 ზომა: L\n* **ფედერიკო ვალვერდე** — 🔥 Player Version (მოთამაშის ვერსია), 💰 67₾, 📏 ზომა: L\n* **ლუის დიაზი** — Fan Version (ფან ვერსია), 💰 55₾, 📏 ზომა: XL\n* **ზინედინ ზიდანი ✨** — საფრანგეთის 2006 წლის მაისური ⭐️ რეტრო ვერსია ✨, 💰 67₾, 📏 ზომები: M, L, XL\n\nშეკვეთისთვის დაგვიკავშირდით Instagram-ზე (@futt_universe) ან Facebook Messenger-ში.",
    "relatedPlayerSlugs": [
      "wirtz",
      "valverde",
      "zidane",
      "mainoo"
    ],
    "publishDate": "2026-08-10",
    "excerptKa": "ფლორიან ვირცი, კობი მეინუ, ბრუნო ფერნანდეში, ხულიან ალვარესი, ვალვერდე, ლუის დიაზი და ზიდანის 2006 წლის რეტრო მაისური.",
    "tags": [
      "Jerseys",
      "Tbilisi",
      "In Stock",
      "Exclusive"
    ],
    "excerptEn": "Florian Wirtz, Kobbie Mainoo, Bruno Fernandes, Julián Álvarez, Valverde, Luis Díaz and Zidane 2006 retro kit.",
    "author": "FUT Universe Curation Team",
    "contentEn": "In stock in FUT Universe Tbilisi:\n* Florian Wirtz — Player Version (67 GEL, Size L)\n* Kobbie Mainoo — Fan Version (55 GEL, Size L)\n* Bruno Fernandes — Fan Version (55 GEL, Size L)\n* Julián Álvarez — Fan Version (55 GEL, Size L)\n* Federico Valverde — Player Version (67 GEL, Size L)\n* Luis Díaz — Fan Version (55 GEL, Size XL)\n* Zinedine Zidane — France 2006 Retro Version (67 GEL, Sizes M, L, XL)\n\nOrder via Instagram (@futt_universe) or Messenger.",
    "titleKa": "ექსკლუზიური საფეხბურთო მაისურები თბილისში — მარაგშია!",
    "readTime": "3 წუთი"
  },
  {
    "slug": "black-friday-sale-2026",
    "titleKa": "🖤🔥 BLACK FRIDAY — 27–30 ნოემბერს აბსოლუტურად ყველა მაისური 49₾!",
    "titleEn": "🖤🔥 BLACK FRIDAY — Every Single Jersey Only 49 GEL (Nov 27–30)!",
    "excerptKa": "მხოლოდ 27-დან 30 ნოემბრის ჩათვლით: FUT Universe-ში აბსოლუტურად ყველა მაისური — Fan Version, Player Version, რეტრო და საკლუბო ფორმები — სულ რაღაც 49 ლარად!",
    "excerptEn": "From November 27 to 30 only: every single jersey at FUT Universe — Fan Version, Player Version, Retro Legends, and Club kits — is flat-priced at just 49 GEL!",
    "publishDate": "2026-11-26",
    "readTime": "2 წუთი",
    "coverImage": "/black-friday-poster.jpg",
    "author": "FUT Universe Curation Team",
    "tags": [
      "Black Friday",
      "49 GEL",
      "Sale",
      "Retro",
      "Player Version",
      "Fan Version",
      "Tbilisi"
    ],
    "relatedPlayerSlugs": [
      "ronaldinho",
      "zidane",
      "mbappe",
      "brunof",
      "mainoo",
      "wirtz",
      "diaz",
      "alvarez"
    ],
    "contentKa": "🖤⚽️ **BLACK FRIDAY — FUT UNIVERSE TBILISI (27–30 ნოემბერი)**\n\nწლის ყველაზე დიდი საფეხბურთო აქცია დაიწყო! **27-დან 30 ნოემბრის ჩათვლით**, ჩვენს ბიბლიოთეკაში არსებული **აბსოლუტურად ყველა მაისური მხოლოდ 49 ლარი ღირს!** 🔥👕\n\nარანაირი დამატებითი პირობა — Player Version, Fan Version, ლეგენდარული რეტრო მაისურები და საკლუბო ფორმები (რომელთა სტანდარტული ფასი 55₾–75₾ იყო) 4 დღის განმავლობაში ერთ ფიქსირებულ ფასად გაიყიდება.\n\n---\n\n### 📦 Black Friday-ს კოლექცია (ყველაფერი 49₾):\n* 🇧🇷 **Ronaldinho Brazil 2002 Retro** — 💰 **49₾** *(ძველი ფასი 67₾)* | 📏 ზომა: **L, XL**\n* 🇫🇷 **Zidane France 1998 Retro** — 💰 **49₾** *(ძველი ფასი 67₾)* | 📏 ზომა: **L, XL**\n* 🇫🇷 **Zidane France 2006 Retro** — 💰 **49₾** *(ძველი ფასი 67₾)* | 📏 ზომა: **M, L, XL**\n* 🇫🇷 **Mbappé France 2018** — 💰 **49₾** *(ძველი ფასი 67₾)* | 📏 ზომა: **XL**\n* 🇪🇸 **Toni Kroos Real Madrid UCL Final** — 💰 **49₾** *(ძველი ფასი 75₾)* | 📏 ზომა: **L**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Cristiano Ronaldo Man Utd 2007/08** — 💰 **49₾** *(ძველი ფასი 75₾)* | 📏 ზომა: **XL**\n* 🇵🇹 **Bruno Fernandes Portugal 2026** — 💰 **49₾** *(ძველი ფასი 55₾)* | 📏 ზომა: **L**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo England 2026** — 💰 **49₾** *(ძველი ფასი 55₾)* | 📏 ზომა: **L**\n* 🇩🇪 **Florian Wirtz Germany 2026** — 💰 **49₾** *(ძველი ფასი 67₾)* | 📏 ზომა: **L**\n* 🇦🇷 **Julián Álvarez Argentina 2026** — 💰 **49₾** *(ძველი ფასი 57₾)* | 📏 ზომა: **L**\n* 🇨🇴 **Luis Díaz Colombia 2026** — 💰 **49₾** *(ძველი ფასი 55₾)* | 📏 ზომა: **XL**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Trent Alexander-Arnold Liverpool** — 💰 **49₾** *(ძველი ფასი 55₾)*\n\n---\n\n### 🏷️ Black Friday პირობა:\n* 🖤 **27–30 ნოემბერი** — **ყველა მაისური 49₾!**\n* ⚡ რაოდენობა შეზღუდულია თბილისის მარაგში.\n\n---\n\n### 📍 როგორ შეუკვეთოთ?\nყველა მაისური ადგილზეა თბილისში, დამზადებულია პრემიუმ სუნთქვადი ქსოვილითა და ოფიციალური დეტალებით.\n* **Instagram:** მოგვწერეთ პირადში — [@futt_universe](https://instagram.com/futt_universe)\n* **მიწოდება:** თბილისში იმავე დღეს კურიერით, რეგიონებში 1-2 სამუშაო დღეში!",
    "contentEn": "🖤⚽️ **BLACK FRIDAY — FUT UNIVERSE TBILISI (NOVEMBER 27–30)**\n\nThe biggest football drop of the year is here! **From November 27 through November 30, every single jersey in FUT Universe is just 49 GEL!** 🔥👕\n\nThat’s the catch — no tiers, no exclusions. Fan Version, Player Version, iconic Retro classics, and Club kits (normally 55–75 GEL) are all flat-priced at **49 GEL** for 4 days only.\n\n---\n\n### 📦 Available Kits (Everything 49 GEL):\n* 🇧🇷 **Ronaldinho Brazil 2002 Retro** — 💰 **49 GEL** *(Was 67 GEL)* | 📏 Sizes: **L, XL**\n* 🇫🇷 **Zidane France 1998 Retro** — 💰 **49 GEL** *(Was 67 GEL)* | 📏 Sizes: **L, XL**\n* 🇫🇷 **Zidane France 2006 Retro** — 💰 **49 GEL** *(Was 67 GEL)* | 📏 Sizes: **M, L, XL**\n* 🇫🇷 **Mbappé France 2018** — 💰 **49 GEL** *(Was 67 GEL)* | 📏 Size: **XL**\n* 🇪🇸 **Toni Kroos Real Madrid UCL Final** — 💰 **49 GEL** *(Was 75 GEL)* | 📏 Size: **L**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Cristiano Ronaldo Man Utd 2007/08** — 💰 **49 GEL** *(Was 75 GEL)* | 📏 Size: **XL**\n* 🇵🇹 **Bruno Fernandes Portugal 2026** — 💰 **49 GEL** *(Was 55 GEL)* | 📏 Size: **L**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo England 2026** — 💰 **49 GEL** *(Was 55 GEL)* | 📏 Size: **L**\n* 🇩🇪 **Florian Wirtz Germany 2026** — 💰 **49 GEL** *(Was 67 GEL)* | 📏 Size: **L**\n* 🇦🇷 **Julián Álvarez Argentina 2026** — 💰 **49 GEL** *(Was 57 GEL)* | 📏 Size: **L**\n* 🇨🇴 **Luis Díaz Colombia 2026** — 💰 **49 GEL** *(Was 55 GEL)* | 📏 Size: **XL**\n* 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Trent Alexander-Arnold Liverpool** — 💰 **49 GEL** *(Was 55 GEL)*\n\n---\n\n### 🏷️ The Black Friday Deal:\n* 🖤 **Nov 27–30** — **Everything is 49 GEL!**\n* ⚡ Limited in-stock quantities in Tbilisi.\n\n---\n\n### 📍 How to Order?\nAll jerseys are physically in stock in Tbilisi with premium breathable fabrics and official player details.\n* **Instagram:** Direct message us at [@futt_universe](https://instagram.com/futt_universe)\n* **Delivery:** Same-day express delivery in Tbilisi, 1-2 business days nationwide!"
  },
  {
    "slug": "fan-version-vs-player-version-guide",
    "titleKa": "⚽ Fan Version vs. Player Version — რა განსხვავებაა საფეხბურთო მაისურების ვერსიებს შორის?",
    "tags": [
      "Guide",
      "Player Version",
      "Fan Version",
      "Jerseys",
      "FUT Universe"
    ],
    "excerptKa": "გაინტერესებთ რით განსხვავდება მოთამაშის ვერსია (Player Version) ფან ვერსიისგან (Fan Version)? დეტალური გზამკვლევი FUT Universe-ის კატალოგის მაგალითებით.",
    "publishDate": "2026-09-16",
    "excerptEn": "Wondering what sets Player Version kits apart from Fan Version jerseys? Detailed guide featuring examples directly from our FUT Universe library.",
    "contentEn": "When choosing a football kit, you'll often encounter two primary specifications: **Fan Version** and **Player Version**. Here is a clear breakdown of the differences:\n\n---\n\n### 1. ⚡️ Player Version\nDesigned for elite performance, exactly matching what professional players wear on the pitch.\n* **Athletic Slim Fit:** Tailored close to the body for maximum mobility and minimal drag.\n* **Heat-Applied Crests & Logos:** 3D silicone heat-pressed crests and badges — ultra-lightweight so no extra weight is added.\n* **Advanced Ventilation:** Features laser-cut perforation zones and micro-mesh breathable weave for maximum heat dissipation.\n* **Examples in FUT Universe:**\n  * 🇩🇪 **Florian Wirtz — Germany 2026 World Cup** (Player Version)\n  * 🇺🇾 **Federico Valverde — Real Madrid & Uruguay** (Player Version)\n\n---\n\n### 2. 🏟️ Fan Version\nCrafted for supporters, offering maximum comfort for everyday wear and matchday cheering.\n* **Regular Comfortable Fit:** Relaxed fit suitable for all body shapes.\n* **Embroidered Crests:** High-density stitched logos for enhanced longevity through countless washes.\n* **Durable Fabric:** Soft, breathable performance polyester ideal for casual wear.\n* **Examples in FUT Universe:**\n  * 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo — England 2026 World Cup**\n  * 🇵🇹 **Bruno Fernandes — Portugal 2026 World Cup**\n  * 🇦🇷 **Julián Álvarez — Argentina 2026 World Cup**\n  * 🇨🇴 **Luis Díaz — Colombia Home Kit**\n\n---\n\n💡 **Which Should You Choose?**\nFor an ultra-lightweight, high-tech athletic fit, go for **Player Version**. For a relaxed, durable, everyday supporter jersey, **Fan Version** is the perfect choice!",
    "author": "FUT Universe Curation Team",
    "readTime": "3 წუთი",
    "titleEn": "⚽ Fan Version vs. Player Version — What is the Difference Between Kit Specs?",
    "relatedPlayerSlugs": [
      "wirtz",
      "valverde",
      "mainoo",
      "brunof",
      "alvarez",
      "diaz"
    ],
    "coverImage": "/img/catalog/b9974aa5085b.webp",
    "contentKa": "როდესაც საფეხბურთო მაისურს ირჩევთ, ხშირად შეხვდებით ორ ძირითად კატეგორიას: **Fan Version (ფან ვერსია)** და **Player Version (მოთამაშის ვერსია)**. აი, რა ძირითადი განსხვავებებია მათ შორის:\n\n---\n\n### 1. ⚡️ Player Version (მოთამაშის ვერსია)\nეს არის მაისური, რომელსაც პროფესიონალი ფეხბურთელები ატარებენ მოედანზე მატჩის დროს.\n* **ჭრა & თარგები (Slim Fit):** მომდგარი, ათლეტური ჭრა, რომელიც იდეალურად ერგება სხეულის ფორმას.\n* **ემბლემები & ლოგოები:** 3D თერმულად დაკრობილი (Heat-Sealed) სილიკონის ან რეზინის ლოგოები — არის ულტრამსუბუქი, რათა არ დამძიმდეს მაისური.\n* **ქსოვილი & ვენტილაცია:** შეიცავს მიკრო-ხვრელებსა და ლაზერულად გაჭრილ სავენტილაციო ზონებს (Micro-mesh) ოფლის მომენტალური აორთქლებისთვის.\n* **FUT Universe-ის მაგალითები:** \n  * 🇩🇪 **Florian Wirtz — Germany 2026 World Cup** (Player Version)\n  * 🇺🇾 **Federico Valverde — Real Madrid & Uruguay** (Player Version)\n\n---\n\n### 2. 🏟️ Fan Version (ფან ვერსია)\nეს არის მაისური, რომელიც შექმნილია გულშემატკივრებისთვის ყოველდღიური მოხმარებისა და სტადიონზე სატარებლად.\n* **ჭრა & თარგები (Regular Fit):** თავისუფალი და კომფორტული ჭრა, რომელიც უხდება ნებისმიერ აღნაგობას.\n* **ემბლემები & ლოგოები:** მკვრივი ქარგვით (Embroidered) შესრულებული ემბლემები, რომლებიც გამოირჩევა მაღალი გამძლეობითა და მრავალჯერადი რეცხვისადმი მდგრადობით.\n* **ქსოვილი:** რბილი, სუნთქვადი პოლიესტერი, რომელიც იდეალურია ყოველდღიური ტარებისთვის.\n* **FUT Universe-ის მაგალითები:**\n  * 🏴󠁧󠁢󠁥󠁮󠁧󠁿 **Kobbie Mainoo — England 2026 World Cup**\n  * 🇵🇹 **Bruno Fernandes — Portugal 2026 World Cup**\n  * 🇦🇷 **Julián Álvarez — Argentina 2026 World Cup**\n  * 🇨🇴 **Luis Díaz — Colombia Home Kit**\n\n---\n\n💡 **რომელი ავირჩიოთ?**\nთუ გსურთ მაქსიმალურად მსუბუქი, ტანზე მომდგარი და ინოვაციური სპორტული მაისური — აირჩიეთ **Player Version**. ხოლო თუ ეძებთ გამძლე, ყოველდღიურ და კომფორტულ მაისურს — **Fan Version** საუკეთესო არჩევანია!"
  }
];
