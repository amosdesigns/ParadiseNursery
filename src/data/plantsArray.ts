type Plant = {
  cost: number;
  name: string;
  description: string;
  quantity: number;
  stockLevel: number;
  image: string;
  id: string;
};

type PlantsArray = {
  category: string;
  plants: Plant[];
}[];

const plantsArray:PlantsArray = [
  {
    category: "Air Purifying Plants",
    plants: [
      {
        name: "Snake Plant",
        image:
          "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
        description: "Produces oxygen at night, improving air quality.",
        cost:15,
        quantity: 1,
        stockLevel: 10,
        id:"snake-plant-1",
      },
      {
        name: "Spider Plant",
        image:
          "https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg",
        description: "Filters formaldehyde and xylene from the air.",
        cost: 12,
        stockLevel: 13,
        quantity:1,
        id:"spider-plant-2",
      },
      {
        name: "Peace Lily",
        image:
          "https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg",
        description: "Removes mold spores and purifies the air.",
        cost:18,
        quantity: 1,
        stockLevel: 1,
        id:"peace-lily-3",
      },
      {
        name: "Boston Fern",
        image:
          "https://cdn.pixabay.com/photo/2020/04/30/19/52/boston-fern-5114414_1280.jpg",
        description: "Adds humidity to the air and removes toxins.",
        cost:20,
        quantity: 1,
        stockLevel: 11,
        id:"boston-fern-3",
      },
      {
        name: "Rubber Plant",
        image:
          "https://cdn.pixabay.com/photo/2020/02/15/11/49/flower-4850729_1280.jpg",
        description: "Easy to care for and effective at removing toxins.",
        cost:17,
        quantity: 1,
        stockLevel: 10,
        id:"rubber-plant-4",
      },
      {
        name: "Aloe Vera",
        image:
          "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
        description: "Purifies the air and has healing properties for skin.",
        cost:14,
        quantity: 1,
        stockLevel: 4,
        id:"aloe-vera-5",
      },
    ],
  },
  {
    category: "Aromatic Fragrant Plants",
    plants: [
      {
        name: "Lavender",
        image:
          "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Calming scent, used in aromatherapy.",
        cost:20,
        quantity: 1,
        stockLevel: 3,
        id:"lavender-6",
      },
      {
        name: "Jasmine",
        image:
          "https://images.unsplash.com/photo-1592729645009-b96d1e63d14b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Sweet fragrance, promotes relaxation.",
        cost:18,
        quantity: 1,
        stockLevel: 5,
        id:"jasmine-7",
      },
      {
        name: "Rosemary",
        image:
          "https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg",
        description: "Invigorating scent, often used in cooking.",
        cost:15,
        quantity: 1,
        stockLevel: 10,
        id:"rosemary-8",  
      },
      {
        name: "Mint",
        image:
          "https://cdn.pixabay.com/photo/2016/01/07/18/16/mint-1126282_1280.jpg",
        description: "Refreshing aroma, used in teas and cooking.",
        cost:12,
        quantity: 1,
        stockLevel: 10,
        id:"mint-9",
      },
      {
        name: "Lemon Balm",
        image:
          "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
        description: "Citrusy scent, relieves stress and promotes sleep.",
        cost:14,
        quantity: 1,
        stockLevel: 10,
        id:"lemon-balm-10",
      },
      {
        name: "Hyacinth",
        image:
          "https://cdn.pixabay.com/photo/2019/04/07/20/20/hyacinth-4110726_1280.jpg",
        description:
          "Hyacinth is a beautiful flowering plant known for its fragrant.",
        cost:22,
        quantity: 1,
        stockLevel: 10,
        id:"hyacinth-11",
      },
    ],
  },
  {
    category: "Insect Repellent Plants",
    plants: [
      {
        name: "oregano",
        image:
          "https://cdn.pixabay.com/photo/2015/05/30/21/20/oregano-790702_1280.jpg",
        description:
          "The oregano plants contains compounds that can deter certain insects.",
        cost:10,
        quantity: 1,
        stockLevel: 10,
        id:"oregano-12",
      },
      {
        name: "Marigold",
        image:
          "https://cdn.pixabay.com/photo/2022/02/22/05/45/marigold-7028063_1280.jpg",
        description:
          "Natural insect repellent, also adds color to the garden.",
        cost:8,
        quantity: 1,
        stockLevel: 10,
        id:"marigold-13", 
      },
      {
        name: "Geraniums",
        image:
          "https://cdn.pixabay.com/photo/2012/04/26/21/51/flowerpot-43270_1280.jpg",
        description:
          "Known for their insect-repelling properties while adding a pleasant scent.",
        cost:20,
        quantity: 1,
        stockLevel: 10,
        id:"geraniums-14",
      },
      {
        name: "Basil",
        image:
          "https://cdn.pixabay.com/photo/2016/07/24/20/48/tulsi-1539181_1280.jpg",
        description: "Repels flies and mosquitoes, also used in cooking.",
        cost: 9,
        stockLevel: 10,
        id:"basil-15",  
      },
      {
        name: "Lavender",
        image:
          "https://images.unsplash.com/photo-1611909023032-2d6b3134ecba?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Calming scent, used in aromatherapy.",
        cost:20,
        quantity: 1,
        stockLevel: 10,
        id:"lavender-16",
      },
      {
        name: "Catnip",
        image:
          "https://cdn.pixabay.com/photo/2015/07/02/21/55/cat-829681_1280.jpg",
        description: "Repels mosquitoes and attracts cats.",
        cost:13,
        quantity: 1,
        stockLevel: 10,
        id:"catnip-17",
      },
    ],
  },
  {
    category: "Medicinal Plants",
    plants: [
      {
        name: "Aloe Vera",
        image:
          "https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283175_1280.jpg",
        description: "Soothing gel used for skin ailments.",
        cost:14,
        quantity: 1,
        stockLevel: 10,
        id:"aloe-vera-5",
      },
      {
        name: "Echinacea",
        image:
          "https://cdn.pixabay.com/photo/2014/12/05/03/53/echinacea-557477_1280.jpg",
        description: "Boosts immune system, helps fight colds.",
        cost: 16,
        quantity: 1,
        stockLevel: 10,
        id:"echinacea-6", 
      },
      {
        name: "Peppermint",
        image:
          "https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg",
        description: "Relieves digestive issues and headaches.",
        cost:13,
        quantity: 1,
        stockLevel: 10,
        id:"peppermint-7",  
      },
      {
        name: "Lemon Balm",
        image:
          "https://cdn.pixabay.com/photo/2019/09/16/07/41/balm-4480134_1280.jpg",
        description: "Calms nerves and promotes relaxation.",
        cost:14,
        quantity: 1,
        stockLevel: 10,
        id:"lemon-balm-8",
      },
      {
        name: "Chamomile",
        image:
          "https://cdn.pixabay.com/photo/2016/08/19/19/48/flowers-1606041_1280.jpg",
        description: "Soothes anxiety and promotes sleep.",
        cost:15,
        quantity: 1,
        stockLevel: 10,
        id:"chamomile-9",
      },
      {
        name: "Calendula",
        image:
          "https://cdn.pixabay.com/photo/2019/07/15/18/28/flowers-4340127_1280.jpg",
        description: "Heals wounds and soothes skin irritations.",
        cost:12,
        quantity: 1,
        stockLevel: 10,
        id:"calendula-10",
      },
    ],
  },
  {
    category: "Low Maintenance Plants",
    plants: [
      {
        name: "ZZ Plant",
        image:
          "https://images.unsplash.com/photo-1632207691143-643e2a9a9361?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Thrives in low light and requires minimal watering.",
        cost:25, 
        quantity: 1,
        stockLevel: 10,
        id:"zz-plant-1",
      },
      {
        name: "Pothos",
        image:
          "https://cdn.pixabay.com/photo/2018/11/15/10/32/plants-3816945_1280.jpg",
        description: "Tolerates neglect and can grow in various conditions.",
        cost:10,
        quantity: 1,
        stockLevel: 10,
        id:"pothos-2",
      },
      {
        name: "Snake Plant",
        image:
          "https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg",
        description:
          "Needs infrequent watering and is resilient to most pests.",
        cost:15,
        quantity: 1,
        stockLevel: 10,
        id:"snake-plant-3",
      },
      {
        name: "Cast Iron Plant",
        image:
          "https://cdn.pixabay.com/photo/2017/02/16/18/04/cast-iron-plant-2072008_1280.jpg",
        description: "Hardy plant that tolerates low light and neglect.",
        cost:20,
        quantity: 1,
        stockLevel: 10,
        id:"cast-iron-plant-4", 
      },
      {
        name: "Succulents",
        image:
          "https://cdn.pixabay.com/photo/2016/11/21/16/05/cacti-1846147_1280.jpg",
        description: "Drought-tolerant plants with unique shapes and colors.",
        cost:18,
        quantity: 1,
        stockLevel: 10,
        id:"succulents-5",
      },
      {
        name: "Aglaonema",
        image:
          "https://cdn.pixabay.com/photo/2014/10/10/04/27/aglaonema-482915_1280.jpg",
        description: "Requires minimal care and adds color to indoor spaces.",
        cost:22,
        quantity: 1,
        stockLevel: 10,
        id:"aglaonema-6", 
      },
    ],
  },
 ];

 export const categories = Array.from(
  new Set(plantsArray.map((plant: { category: string }) => plant.category))
);

export const plants = Array.from(
  new Set(plantsArray.map((plant: { plants: Plant[] }) => plant.plants))
);

export type { Plant, PlantsArray };
export default plantsArray;
