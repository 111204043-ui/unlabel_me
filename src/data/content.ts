export interface BilingualText {
  zh: string;
  en: string;
}

export type FlowerId = 'lily' | 'violet' | 'anemone' | 'cosmos';

export interface FlowerContent {
  id: FlowerId;
  name: BilingualText;
  negativeLabels: [BilingualText, BilingualText];
  positiveLabels: [BilingualText, BilingualText];
}

export interface ExhibitionContent {
  title: string;
  subtitle: string;
  intro: BilingualText;
  flowers: FlowerContent[];
  ending: {
    title: string;
    subtitle: string;
    zh: string;
    en: string;
  };
  artworkStatement: {
    zh: string;
  };
  coreMessage: BilingualText;
}

export const EXHIBITION_CONTENT: ExhibitionContent = {
  title: 'UNLABEL ME',
  subtitle: 'A Garden Beyond Labels',
  intro: {
    zh: '有些名字，是別人替我們取的。\n有些標籤，從來不是我們選擇的。\n\n在這座花園裡，四朵花承載著不同的故事。它們曾被評價、被分類，也曾因為不符合期待而被否定。\n\n現在，試著拿起那些標籤。\n\n讓花回到自己的模樣。',
    en: 'Some names are given to us.\nSome labels were never ours to choose.\n\nIn this garden, four flowers carry different stories. They have been judged, categorized, and measured against expectations.\n\nNow, take a moment to remove those labels.\n\nLet each flower be itself.',
  },
  flowers: [
    {
      id: 'lily',
      name: {
        zh: '百合',
        en: 'Lily',
      },
      negativeLabels: [
        {
          zh: '不夠像個男人',
          en: 'Not Man Enough',
        },
        {
          zh: '不像個女生',
          en: 'Not Feminine Enough',
        },
      ],
      positiveLabels: [
        {
          zh: '不必符合期待',
          en: 'Beyond Expectations',
        },
        {
          zh: '自在做自己',
          en: 'Free to Be Me',
        },
      ],
    },
    {
      id: 'violet',
      name: {
        zh: '紫羅蘭',
        en: 'Violet',
      },
      negativeLabels: [
        {
          zh: '這不正常',
          en: 'Not Normal',
        },
        {
          zh: '只是個階段',
          en: 'Just a Phase',
        },
      ],
      positiveLabels: [
        {
          zh: '愛沒有標準',
          en: 'Love Has No Rules',
        },
        {
          zh: '我的愛是真實的',
          en: 'My Love Is Real',
        },
      ],
    },
    {
      id: 'anemone',
      name: {
        zh: '銀蓮花',
        en: 'Anemone',
      },
      negativeLabels: [
        {
          zh: '你到底是誰？',
          en: 'What Are You?',
        },
        {
          zh: '太奇怪了',
          en: 'Too Different',
        },
      ],
      positiveLabels: [
        {
          zh: '由我定義',
          en: 'I Define Me',
        },
        {
          zh: '不必被分類',
          en: 'Beyond Categories',
        },
      ],
    },
    {
      id: 'cosmos',
      name: {
        zh: '波斯菊',
        en: 'Cosmos',
      },
      negativeLabels: [
        {
          zh: '不被理解',
          en: 'Misunderstood',
        },
        {
          zh: '不夠好',
          en: 'Not Good Enough',
        },
      ],
      positiveLabels: [
        {
          zh: '我值得被理解',
          en: 'I Deserve Understanding',
        },
        {
          zh: '我值得存在',
          en: 'I Am Enough',
        },
      ],
    },
  ],
  ending: {
    title: 'YOU ARE NOT A LABEL.',
    subtitle: 'You are a garden.',
    zh: '你不需要成為任何人期待的模樣。\n\n你不必急著找到答案，\n也不必向世界解釋自己。\n\n有些標籤，或許曾經留下痕跡。\n但它們不代表你的全部。\n\n願你在自己的時間裡，\n長成自己喜歡的模樣。',
    en: "You don't have to become who others expect you to be.\n\nYou don't need all the answers.\nYou don't owe the world an explanation.\n\nSome labels may have left their marks.\nBut they are never your whole story.\n\nMay you grow, in your own time,\ninto someone you choose to be.",
  },
  artworkStatement: {
    zh: '《UNLABEL ME》以四朵被貼上不同標籤的花，隱喻社會對性別、性傾向與自我認同的分類與評價。觀者透過親手移除標籤，見證花朵逐漸盛開。作品不試圖美化曾經的傷害，也不要求每個人都立即接納自己，而是希望創造一個可以暫時放下外界眼光的空間，讓每個人重新思考：我是誰，應該由誰定義？',
  },
  coreMessage: {
    en: 'You are not what they call you.\nYou are what you choose to grow into.',
    zh: '你不是別人如何稱呼你的模樣，而是你選擇成為的自己。',
  },
};
