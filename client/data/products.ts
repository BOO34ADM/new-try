export interface Product {
  id: string;
  name: string;
  price: number;
  category: "tshirts" | "hoodies";
  frontImage: string;
  backImage: string;
  description: string;
}

export const products: Product[] = [
  {
    id: "tshirt-1",
    name: "SA9R 1er VERSION",
    price: 120,
    category: "tshirts",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F16a34409687c4f46ac8bcc980097dc14?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2Fb9059f6acfcd477eb71c6edb82259bef?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
  {
    id: "tshirt-2",
    name: "SA9R – Blood Wings",
    price: 120,
    category: "tshirts",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F16a34409687c4f46ac8bcc980097dc14?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F4eb692e9e4ff480dabd0c4ff75a97fa7?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
  {
    id: "tshirt-3",
    name: "SA9R GOLD VERSION",
    price: 120,
    category: "tshirts",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F95ce0f2dbff940b8a0a4b783036d8ea0?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F84e194571e2248a59858158f00b691df?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
  {
    id: "hoodie-1",
    name: "SA9R Black",
    price: 170,
    category: "hoodies",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2Fea31766e7b8a45f0a1800b700f1cf4d0?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F8105d5dea2fb458db0220a94621cc970?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
  {
    id: "hoodie-2",
    name: "صقر",
    price: 170,
    category: "hoodies",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2Fea31766e7b8a45f0a1800b700f1cf4d0?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2Fdf8e8f2506ef4ed19f8a623180e80c54?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
  {
    id: "hoodie-3",
    name: "SA9R – Red Orbit",
    price: 170,
    category: "hoodies",
    frontImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F31867c078f8f465f863ff8ef618df72e?format=webp&width=800&height=1200",
    backImage:
      "https://cdn.builder.io/api/v1/image/assets%2F655e17305f8242b79dbf44ce4d0d1ed5%2F34e2059b95814385917ae723b8356d6a?format=webp&width=800&height=1200",
    description: "Made in Morocco\n100% Cotton\nPremium streetwear quality",
  },
];
