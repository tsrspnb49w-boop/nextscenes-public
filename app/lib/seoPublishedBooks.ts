// Curated facts for public SEO pages. Do not infer ISBNs, prices, editions or reviews.
// This catalogue is intentionally limited to book titles with confirmed publication and cover assets.
export type PublicBookLocale = "en" | "fr";
export type PublicBook = {
  id: string;
  title: string;
  language: PublicBookLocale;
  bookLanguage?: PublicBookLocale;
  format?: string;
  pages?: number;
  isbn?: string;
  overview?: string[];
  authorBio?: string;
  readingGuide?: { category: string; introduction: string; questions: string[] };
  href: string;
  alternateHref: string;
  cover: string;
  summary: string;
  themes: string;
  amazonSearchUrl: string;
  author: string;
};

export const publicPublishedBooks: Record<PublicBookLocale, PublicBook[]> = {
  en: [
    {
      id: "a-place-in-the-sun-en",
      title: "A Place in the Sun",
      language: "en",
      bookLanguage: "en",
      format: "Paperback · 6 × 9 in",
      pages: 288,
      isbn: "9798140593759",
      href: "/books/a-place-in-the-sun",
      alternateHref: "/fr/books/a-place-in-the-sun",
      cover: "/images/covers/featured-flat/a-place-in-the-sun-sharp.webp",
      summary: "In colonial-era Tekota, a fictional West African setting, Zakka and Matta's love is tested by marriage obligations, an unpaid bride price and the claims of Matta's estranged husband.",
      themes: "Love, tradition, friendship, loyalty and personal freedom",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HQY8VBGM",
      author: "Kola King",
      authorBio: "Kola King is a writer and storyteller whose work explores African history, culture and the far-reaching impact of colonialism on the lives of ordinary people.",
      overview: [
        "Set in Tekota, in the fictional country of Songhaland, A Place in the Sun follows a love story shaped by the tensions between personal choice and customary obligation in colonial Africa.",
        "Zakka falls deeply in love with Matta, but their hopes for a future together encounter an unresolved marriage. Matta's family has yet to return the bride price to her estranged husband, Gora. Under the tradition that governs their community, she is still considered Gora's wife.",
        "As Gora seeks to reclaim Matta, the three are drawn into a difficult struggle over love, loyalty and the weight of tradition. A story of friendship, love and tragedy asks what it takes for people to find a place of their own."
      ],
    },
    {
      id: "ugo-butterfly-en",
      readingGuide: {"category":"Children’s story","introduction":"Read together and talk about how curiosity can lead to learning, and how courage and respect can guide us when we meet something unfamiliar.","questions":["What is the difference between curiosity and carelessness?","How can we show kindness and respect to older people?"]},
      title: "Ugo and the Butterfly Woman",
      language: "en",
      href: "/books/ugo-and-the-butterfly-woman",
      alternateHref: "/fr/books/ugo-et-la-femme-papillon",
      cover: "/images/covers/featured-flat/ugo-butterfly-woman.webp",
      summary: "A children's story about an unexpected encounter, curiosity, kindness, courage and respect for elders.",
      themes: "Wonder, kindness, courage and respect",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H2MQQ65Y",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-dog-en",
      readingGuide: {"category":"Children’s story","introduction":"A reading choice for conversations about friendship with animals, the responsibilities of caring for a pet and the meaning of loyalty.","questions":["How can we show a pet that we care?","What does it mean to be a loyal friend, even when words are not needed?"]},
      title: "Ugo and Her Pet Dog",
      language: "en",
      href: "/books/ugo-and-her-pet-dog",
      alternateHref: "/fr/books/ugo-et-son-petit-chien",
      cover: "/images/covers/ugo-her-pet-dog-flat-2d.webp",
      summary: "A children's story celebrating loyalty, friendship, kindness and the bond between a girl and her dog.",
      themes: "Loyalty, friendship, courage and kindness",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H2TS9XWQ",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-awa-en",
      readingGuide: {"category":"Children’s story","introduction":"Read together and explore the everyday choices that help friendships grow. The book’s themes offer an opportunity to discuss kindness and understanding at home or in a reading group.","questions":["How can we help a friend feel understood?","What small acts of kindness can strengthen a friendship?"]},
      title: "Ugo and Her Friend, Awa",
      language: "en",
      href: "/books/ugo-and-her-friend-awa",
      alternateHref: "/fr/books/ugo-et-son-amie-awa",
      cover: "/images/covers/featured-flat/ugo-and-her-friend-awa.webp",
      summary: "A children's story about Ugo and her friend Awa, celebrating friendship, kindness and understanding.",
      themes: "Friendship, kindness and understanding",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H45MFMMB",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-adja-en",
      title: "Ugo and Her Friend, Adja: The Saturday Cup",
      language: "en",
      bookLanguage: "en",
      format: "Paperback · 8.5 × 8.5 in",
      pages: 66,
      href: "/books/ugo-and-her-friend-adja",
      alternateHref: "/fr/books/ugo-and-her-friend-adja",
      cover: "/images/covers/featured-flat/ugo-and-her-friend-adja.webp",
      summary: "In the village of Aro, Ugo, Adja, Chidi and Musa look forward to the Saturday Cup. Through a day full of surprises, they discover that friendship, honesty, kindness and fair play matter more than a trophy.",
      themes: "Friendship, honesty, responsibility, kindness and respect",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HX2YZN81",
      author: "Goddy Oguzie",
      overview: ["An illustrated story for children aged 4–10."],
      readingGuide: {"category":"Children’s story","introduction":"Read together and talk about honesty, respect for others and how to be a good sport even when a match is lost.","questions":["What does Chidi do when the referee makes a mistake?","How can we show respect to our opponents, even when we lose?"]},
    },
    {
      id: "ugo-birthdays-en",
      title: "Ugo and Her Friends: Two Birthdays",
      language: "en",
      bookLanguage: "en",
      format: "Paperback",
      href: "/books/ugo-and-her-friends-two-birthdays",
      alternateHref: "/fr/books/ugo-et-ses-amis-deux-anniversaires",
      cover: "/images/covers/featured-flat/ugo-two-birthdays-en.webp",
      summary: "When Abu invites his friends to celebrate his birthday, nobody imagines that the day will bring a wonderful surprise to another child. Through friendship, kindness and generosity, Ugo and her friends discover that happiness grows when it is shared.",
      themes: "Friendship, kindness, generosity, hospitality and community",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HYHDZT83",
      author: "Goddy Oguzie",
      overview: ["An illustrated story for children aged 4–10."],
      readingGuide: {"category":"Children’s story","introduction":"Read together and talk about the joy of sharing, being thoughtful and making others feel welcome.","questions":["How do Ugo and her friends make Binta’s birthday special?","What small act of kindness could make someone else’s day brighter?"]},
    },
    {
      id: "tarllus-en",
      readingGuide: {"category":"Novel","introduction":"For readers interested in moral choices and their consequences, Tarllus’s journey offers a starting point for reflection on responsibility and the character we develop through our decisions.","questions":["What makes a difficult choice the right one?","How should a person respond to the consequences of a decision?"]},
      title: "The Trials of Tarllus",
      language: "en",
      href: "/books/the-trials-of-tarllus",
      alternateHref: "/fr/books/les-epreuves-de-tarllus",
      cover: "/images/covers/featured-flat/trials-of-tarllus-en.webp",
      summary: "A novel exploring the trials, moral choices and consequences that shape Tarllus's journey.",
      themes: "Moral choices, responsibility and human character",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H9NLFKP4",
      author: "Goddy Oguzie",
    },
    {
      id: "wayfarer-en",
      readingGuide: {"category":"Reflections on life","introduction":"A reading choice for quiet reflection or thoughtful discussion about personal values, the decisions that shape our lives and the search for meaning.","questions":["Which values help us make difficult decisions?","How can reflection change the way we respond to everyday challenges?"]},
      title: "Reflections of the Wayfarer",
      language: "en",
      href: "/books/reflections-of-the-wayfarer",
      alternateHref: "/fr/books/reflexions-dun-voyageur",
      cover: "/images/covers/featured-flat/reflections-wayfarer.webp",
      summary: "Thoughtful reflections on life's choices, human values, character and the search for meaning.",
      themes: "Life, character, choices and reflection",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H5BTFR7Z",
      author: "Goddy Oguzie",
    },
  ],
  fr: [
    {
      id: "a-place-in-the-sun-fr",
      title: "A Place in the Sun",
      language: "fr",
      bookLanguage: "en",
      format: "Broché · 6 × 9 pouces",
      pages: 288,
      isbn: "9798140593759",
      href: "/fr/books/a-place-in-the-sun",
      alternateHref: "/books/a-place-in-the-sun",
      cover: "/images/covers/featured-flat/a-place-in-the-sun-sharp.webp",
      summary: "Dans la ville fictive de Tekota, en Afrique de l’Ouest à l’époque coloniale, l’amour de Zakka et Matta se heurte aux obligations du mariage, à la restitution du prix de la fiancée et aux revendications d’un époux dont Matta est séparée.",
      themes: "Amour, traditions, amitié, fidélité et liberté de choisir",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HQY8VBGM",
      author: "Kola King",
      authorBio: "Kola King est un écrivain et conteur qui s’intéresse à l’histoire, aux cultures africaines et aux conséquences de la colonisation sur la vie des populations.",
      overview: [
        "Situé à Tekota, dans le pays imaginaire de Songhaland, A Place in the Sun raconte un amour mis à l’épreuve par les règles sociales et les obligations coutumières dans l’Afrique coloniale.",
        "Zakka aime profondément Matta, mais le chemin vers une vie commune reste entravé par un mariage non résolu. La famille de Matta n’a pas encore restitué le prix de la fiancée à Gora, son époux dont elle est séparée. Aux yeux de la tradition, elle demeure son épouse.",
        "Lorsque Gora cherche à la reconquérir, les personnages se retrouvent confrontés à des choix difficiles entre amour, loyauté et coutume. Ce roman explore aussi l’amitié, la tragédie et la recherche d’une place à soi."
      ],
    },
    {
      id: "ugo-butterfly-fr",
      readingGuide: {"category":"Livre jeunesse","introduction":"Lisez ensemble et échangez sur ce que la curiosité peut nous apprendre, et sur la manière dont le courage et le respect peuvent nous guider face à l’inconnu.","questions":["Quelle différence y a-t-il entre la curiosité et l’imprudence ?","Comment témoigner de la bienveillance et du respect aux personnes âgées ?"]},
      title: "Ugo et la Femme-Papillon",
      language: "fr",
      href: "/fr/books/ugo-et-la-femme-papillon",
      alternateHref: "/books/ugo-and-the-butterfly-woman",
      cover: "/images/covers/featured-flat/ugo-femme-papillon.webp",
      summary: "Une histoire pour enfants sur une rencontre inattendue, la curiosité, la bonté, le courage et le respect des anciens.",
      themes: "Émerveillement, bonté, courage et respect",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H2VJ36MR",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-dog-fr",
      readingGuide: {"category":"Livre jeunesse","introduction":"Une lecture pour échanger sur l’amitié avec les animaux, la responsabilité de prendre soin d’un animal de compagnie et le sens de la fidélité.","questions":["Comment montrer à un animal que nous prenons soin de lui ?","Que signifie être un ami fidèle, même lorsque les mots ne sont pas nécessaires ?"]},
      title: "Ugo et son petit chien",
      language: "fr",
      href: "/fr/books/ugo-et-son-petit-chien",
      alternateHref: "/books/ugo-and-her-pet-dog",
      cover: "/images/covers/featured-flat/ugo-et-son-petit-chien.webp",
      summary: "Un livre pour enfants sur la fidélité, la vraie amitié, la gentillesse et les liens entre une jeune fille et son chien.",
      themes: "Fidélité, amitié, courage et bonté",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H3HFZ12S",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-awa-fr",
      readingGuide: {"category":"Livre jeunesse","introduction":"Lisez ensemble et explorez les gestes du quotidien qui font grandir l’amitié. Les thèmes du livre invitent à parler de bienveillance et de compréhension en famille ou dans un club de lecture.","questions":["Comment aider un ami à se sentir compris ?","Quels petits gestes de bienveillance peuvent renforcer une amitié ?"]},
      title: "Ugo et son amie Awa",
      language: "fr",
      href: "/fr/books/ugo-et-son-amie-awa",
      alternateHref: "/books/ugo-and-her-friend-awa",
      cover: "/images/covers/ugo-et-son-amie-awa-fr-cover.jpg",
      summary: "Une histoire pour enfants autour d’Ugo et de son amie Awa, célébrant l’amitié, la bonté et la compréhension.",
      themes: "Amitié, bonté et compréhension",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H6SHPMMN",
      author: "Goddy Oguzie",
    },
    {
      id: "ugo-adja-fr",
      title: "Ugo et son amie Adja : La Coupe du samedi",
      language: "fr",
      bookLanguage: "fr",
      format: "Broché · 8,5 × 8,5 pouces",
      pages: 66,
      href: "/fr/books/ugo-and-her-friend-adja",
      alternateHref: "/books/ugo-and-her-friend-adja",
      cover: "/images/covers/featured-flat/ugo-et-son-amie-adja.webp",
      summary: "Au village d’Aro, Ugo, Adja, Chidi et Musa attendent avec impatience la Coupe du samedi. Au fil d’une journée riche en surprises, ils découvrent que l’amitié, l’honnêteté, la bienveillance et le fair-play comptent davantage qu’un trophée.",
      themes: "Amitié, honnêteté, responsabilité, entraide et respect",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HX4BVB5P",
      author: "Goddy Oguzie",
      overview: ["Une histoire illustrée destinée aux enfants de 4 à 10 ans."],
      readingGuide: {"category":"Livre jeunesse","introduction":"Lisez ensemble et échangez sur l’honnêteté, le respect des autres et la manière de rester de bons camarades, même lorsque l’on perd un match.","questions":["Que fait Chidi lorsque l’arbitre se trompe ?","Comment montrer du respect à ses adversaires, même après une défaite ?"]},
    },
    {
      id: "ugo-birthdays-fr",
      title: "Ugo et ses amis : Deux anniversaires",
      language: "fr",
      bookLanguage: "fr",
      format: "Broché",
      href: "/fr/books/ugo-et-ses-amis-deux-anniversaires",
      alternateHref: "/books/ugo-and-her-friends-two-birthdays",
      cover: "/images/covers/featured-flat/ugo-two-birthdays-fr.webp",
      summary: "Lorsqu’Abu invite ses amis à fêter son anniversaire, personne n’imagine que cette journée réservera une merveilleuse surprise à une autre enfant. À travers l’amitié, la bienveillance et la générosité, Ugo et ses amis découvrent que le bonheur grandit lorsqu’on le partage.",
      themes: "Amitié, bienveillance, générosité, hospitalité et solidarité",
      amazonSearchUrl: "https://www.amazon.com/dp/B0HYGYWZQF",
      author: "Goddy Oguzie",
      overview: ["Une histoire illustrée destinée aux enfants de 4 à 10 ans."],
      readingGuide: {"category":"Livre jeunesse","introduction":"Lisez ensemble et échangez sur la joie du partage, la bienveillance et l’importance d’accueillir les autres.","questions":["Comment Ugo et ses amis rendent-ils l’anniversaire de Binta inoubliable ?","Quel petit geste de bonté pourrait illuminer la journée de quelqu’un ?"]},
    },
    {
      id: "tarllus-fr",
      readingGuide: {"category":"Roman","introduction":"Pour les lecteurs qui s’intéressent aux choix moraux et à leurs conséquences, le parcours de Tarllus invite à réfléchir à la responsabilité et au caractère que nos décisions contribuent à former.","questions":["Qu’est-ce qui rend un choix difficile juste ?","Comment assumer les conséquences d’une décision ?"]},
      title: "Les Épreuves de Tarllus",
      language: "fr",
      href: "/fr/books/les-epreuves-de-tarllus",
      alternateHref: "/books/the-trials-of-tarllus",
      cover: "/images/covers/featured-flat/trials-of-tarllus-fr.webp",
      summary: "Un roman sur les épreuves, les choix moraux et les conséquences qui façonnent le parcours de Tarllus.",
      themes: "Choix moraux, responsabilité et caractère humain",
      amazonSearchUrl: "https://www.amazon.fr/dp/B0HB4P9HS1",
      author: "Goddy Oguzie",
    },
    {
      id: "wayfarer-fr",
      readingGuide: {"category":"Réflexions sur la vie","introduction":"Une lecture propice à la réflexion personnelle ou aux échanges sur les valeurs humaines, les décisions qui façonnent notre existence et la recherche de sens.","questions":["Quelles valeurs nous aident à prendre des décisions difficiles ?","Comment la réflexion peut-elle changer notre manière d’aborder les difficultés du quotidien ?"]},
      title: "Réflexions d’un Voyageur",
      language: "fr",
      href: "/fr/books/reflexions-dun-voyageur",
      alternateHref: "/books/reflections-of-the-wayfarer",
      cover: "/images/covers/featured-flat/reflexions-voyageur.webp",
      summary: "Des réflexions sur les choix de la vie, les valeurs humaines, le caractère et la quête de sens.",
      themes: "Vie, caractère, choix et réflexion",
      amazonSearchUrl: "https://www.amazon.com/dp/B0H5JNJQ7F",
      author: "Goddy Oguzie",
    },
  ],
};

export function getPublicBook(locale: PublicBookLocale, id: string): PublicBook {
  const book = publicPublishedBooks[locale].find((entry) => entry.id === id);
  if (!book) throw new Error("Unknown public book record: " + id);
  return book;
}

// Keep the published summary intact and use the existing themes in search descriptions.
export function publishedBookSearchDescription(book: PublicBook): string {
  const fr = book.language === "fr";
  return book.readingGuide ? book.summary + (fr ? " Thèmes : " : " Themes: ") + book.themes + "." : book.summary + (fr ? " Présentation en français du livre de " : " Discover the book by ") + book.author + ".";
}
