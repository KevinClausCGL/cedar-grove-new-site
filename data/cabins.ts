// /data/cabins.ts

export type Cabin = {
    name: string;
    slug: string;
    imageUrl: string;
    sleeps: number;
    beds: number;
    baths: number;
    description: string;
    type: 'lodge' | 'cabin';
  };
  
  export const cabins: Cabin[] = [
    {
      name: 'Cedar Hill Lodge',
      slug: 'cedar-hill-lodge',
      imageUrl: '/images/cabins/cedar-hill-lodge.jpg',
      sleeps: 30,
      beds: 8,
      baths: 5,
      description: 'Our largest lodge, perfect for family reunions, retreats, and large gatherings.',
      type: 'lodge',
    },
    {
      name: 'Stillwater Lodge',
      slug: 'stillwater-lodge',
      imageUrl: '/images/cabins/stillwater-lodge.jpg',
      sleeps: 19,
      beds: 6,
      baths: 4,
      description: 'A spacious lodge with beautiful wooded views and room for the whole group.',
      type: 'lodge',
    },
    {
      name: 'Deer Run Cabin',
      slug: 'deer-run',
      imageUrl: '/images/cabins/deer-run.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A cozy cabin tucked into the trees, perfect for couples or small families.',
      type: 'cabin',
    },
    {
      name: 'Whispering Pine Cabin',
      slug: 'whispering-pine',
      imageUrl: '/images/cabins/whispering-pine.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A charming cabin with rustic touches and peaceful surroundings.',
      type: 'cabin',
    },
    {
      name: 'Pine Grove Cabin',
      slug: 'pine-grove',
      imageUrl: '/images/cabins/pine-grove.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A warm, inviting cabin ideal for a relaxing getaway.',
      type: 'cabin',
    },
    {
      name: 'Oldfield Cabin',
      slug: 'oldfield',
      imageUrl: '/images/cabins/oldfield.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A classic cabin experience with modern comforts.',
      type: 'cabin',
    },
    {
      name: 'Oakwood Cabin',
      slug: 'oakwood',
      imageUrl: '/images/cabins/oakwood.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A bright, comfortable cabin surrounded by nature.',
      type: 'cabin',
    },
    {
      name: 'Maplewood Cabin',
      slug: 'maplewood',
      imageUrl: '/images/cabins/maplewood.jpg',
      sleeps: 4,
      beds: 2,
      baths: 1,
      description: 'A relaxing cabin retreat with easy access to all property amenities.',
      type: 'cabin',
    },
  ];
  