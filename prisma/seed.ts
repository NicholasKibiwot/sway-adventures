import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("Cleaning up database...");
  await prisma.payment.deleteMany({});
  await prisma.booking.deleteMany({});
  await prisma.tripStayOption.deleteMany({});
  await prisma.partnerStayImage.deleteMany({});
  await prisma.partnerStay.deleteMany({});
  await prisma.tripDate.deleteMany({});
  await prisma.tripInclusion.deleteMany({});
  await prisma.itinerary.deleteMany({});
  await prisma.tripImage.deleteMany({});
  await prisma.trip.deleteMany({});
  await prisma.destination.deleteMany({});
  await prisma.customer.deleteMany({});
  await prisma.inquiry.deleteMany({});
  await prisma.testimonial.deleteMany({});

  console.log("Seeding Destinations...");
  const mara = await prisma.destination.create({
    data: {
      name: "Maasai Mara",
      slug: "maasai-mara",
      region: "Rift Valley",
      summary: "World-renowned safari destination famous for the Great Wildebeest Migration, big cat sightings, and rolling savannah hills.",
      heroImage: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=1200",
      bestMonths: ["July", "August", "September", "October", "December"],
      tripTypes: ["Wildlife", "Group Adventures", "Luxury Safaris"],
      isFeatured: true,
    },
  });

  const diani = await prisma.destination.create({
    data: {
      name: "Diani Beach",
      slug: "diani-beach",
      region: "Coast",
      summary: "Flawless white sands, rustling palms, and emerald blue waters make Diani the premier beach paradise of East Africa.",
      heroImage: "https://images.unsplash.com/photo-1589979482837-e744ad44ff52?auto=format&fit=crop&q=80&w=1200",
      bestMonths: ["January", "February", "July", "August", "December"],
      tripTypes: ["Coast", "Wellness Retreats", "Private Getaways"],
      isFeatured: true,
    },
  });

  const naivasha = await prisma.destination.create({
    data: {
      name: "Naivasha",
      slug: "naivasha",
      region: "Rift Valley",
      summary: "A beautiful freshwater lake surrounded by yellow-fever acacia forests, famous for birdwatching, boat safaris, and wellness spas.",
      heroImage: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=1200",
      bestMonths: ["January", "March", "June", "September", "October"],
      tripTypes: ["City Escapes", "Wellness Retreats", "Group Adventures"],
      isFeatured: true,
    },
  });

  const mtkenya = await prisma.destination.create({
    data: {
      name: "Mount Kenya",
      slug: "mt-kenya",
      region: "Central",
      summary: "Africa's second-highest peak, offering dramatic snow-capped summits, moorlands, and challenging routes for adventure trekkers.",
      heroImage: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=1200",
      bestMonths: ["January", "February", "August", "September"],
      tripTypes: ["Mountains", "Group Adventures"],
      isFeatured: false,
    },
  });

  console.log("Seeding Partner Stays...");
  const maraStay = await prisma.partnerStay.create({
    data: {
      name: "Mara Serena Safari Lodge",
      slug: "mara-serena",
      destinationId: mara.id,
      type: "Lodge",
      starRating: 5,
      description: "Perched high on a hill overlooking the Maasai Mara plains, offering breathtaking views, game drives, and traditional luxury.",
      amenities: ["Swimming Pool", "Spa", "Free WiFi", "Bar & Restaurant", "Game Drives Included"],
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&q=80&w=600", alt: "Lodge View" }
        ]
      }
    },
  });

  const dianiStay = await prisma.partnerStay.create({
    data: {
      name: "The Sands at Nomad",
      slug: "sands-at-nomad",
      destinationId: diani.id,
      type: "Hotel",
      starRating: 5,
      description: "Nestled in an indigenous coastal forest with direct access to Diani's pristine beach, this hotel blends luxury with ecological responsibility.",
      amenities: ["Direct Beach Access", "Spa & Gym", "Diving Center", "Beachfront Restaurant", "Bar"],
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=600", alt: "Poolside sands" }
        ]
      }
    },
  });

  const naivashaStay = await prisma.partnerStay.create({
    data: {
      name: "Enashipai Resort & Spa",
      slug: "enashipai-resort",
      destinationId: naivasha.id,
      type: "Resort",
      starRating: 5,
      description: "A chic spa resort in Naivasha offering state-of-the-art wellness therapy, lake cottages, and manicured gardens.",
      amenities: ["Award-Winning Spa", "Pool & Fitness Center", "Nightclub", "Lake Boat Access", "Conference Room"],
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=600", alt: "Spa Resort" }
        ]
      }
    },
  });

  console.log("Seeding Trips...");
  const tripMara = await prisma.trip.create({
    data: {
      destinationId: mara.id,
      title: "3 Days Maasai Mara Wildebeest Safari",
      slug: "3-days-maasai-mara-safari",
      summary: "Witness the legendary African wildlife safari in the Maasai Mara, with guided game drives and premium accommodation options.",
      description: "Experience the magic of Africa on this 3-day guided safari. You'll drive through the Savannah, tracking lions, cheetahs, elephants, and during July to October, the spectacular Great Migration. Our local guide shares deep wildlife stories, and we ensure high-quality inclusions like custom 4x4 Land Cruiser transport, all meals, and park entry fees.",
      durationDays: 3,
      basePrice: 45000,
      currency: "KES",
      tripType: "Wildlife",
      difficulty: "Easy",
      groupSizeMin: 2,
      groupSizeMax: 12,
      isFeatured: true,
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800", alt: "Lion in Maasai Mara" },
          { url: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80&w=800", alt: "Savannah sunset" }
        ]
      },
      itineraries: {
        create: [
          { dayNumber: 1, title: "Nairobi to Maasai Mara", details: "Depart from Nairobi in our custom 4x4 land cruiser. Stopover at Great Rift Valley viewpoint. Arrive for lunch, rest, and then head out for an afternoon introductory game drive." },
          { dayNumber: 2, title: "Full Day Game Drives", details: "Spend a full day exploring the Mara reserve. Track the Big Five and visit the Mara River. Picnic lunch is served under an acacia tree in the wild." },
          { dayNumber: 3, title: "Morning Safari & Return", details: "Sunrise game drive when predators are most active. After breakfast, check out and drive back to Nairobi, arriving in the afternoon." }
        ]
      },
      inclusions: {
        create: [
          { label: "Custom 4x4 Land Cruiser transport", included: true },
          { label: "All park fees and conservation taxes", included: true },
          { label: "All meals (Breakfast, Lunch, Dinner)", included: true },
          { label: "Expert English-speaking guide", included: true },
          { label: "Personal expenses & tips", included: false },
          { label: "Alcoholic beverages", included: false }
        ]
      },
      dates: {
        create: [
          { startDate: new Date("2026-08-10T08:00:00Z"), endDate: new Date("2026-08-12T17:00:00Z"), capacity: 12, spotsLeft: 10 },
          { startDate: new Date("2026-09-15T08:00:00Z"), endDate: new Date("2026-09-17T17:00:00Z"), capacity: 12, spotsLeft: 12 },
          { startDate: new Date("2026-12-20T08:00:00Z"), endDate: new Date("2026-12-22T17:00:00Z"), capacity: 12, spotsLeft: 8, priceOverride: 55000 }
        ]
      }
    }
  });

  const tripDiani = await prisma.trip.create({
    data: {
      destinationId: diani.id,
      title: "5 Days Diani Beach Tropical Holiday",
      slug: "5-days-diani-beach-tropical-holiday",
      summary: "Relax on the world-class Diani beaches, complete with coral reef snorkeling, dhow tours, and luxury beachfront stays.",
      description: "Escape to the coastal paradise of Diani. Perfect for couples, groups, and solo travelers seeking sunshine, swimming in warm ocean waves, and exploring Kenyan coastal culture. Includes snorkeling in Wasini Marine Park, seafood lunches on the beach, and plenty of leisure time.",
      durationDays: 5,
      basePrice: 58000,
      currency: "KES",
      tripType: "Coast",
      difficulty: "Easy",
      groupSizeMin: 1,
      groupSizeMax: 15,
      isFeatured: true,
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1589979482837-e744ad44ff52?auto=format&fit=crop&q=80&w=800", alt: "Diani Beach coast" },
          { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800", alt: "Sunset beach resort" }
        ]
      },
      itineraries: {
        create: [
          { dayNumber: 1, title: "Fly to Diani", details: "Fly from Wilson Airport directly into Ukunda (Diani). Meet our driver and transfer to your beachfront resort. Evening beach walk and dinner." },
          { dayNumber: 2, title: "Beach Relaxation & Water Sports", details: "Leisure day on the white sands. Optional activities include kitesurfing, jet-skiing, or visiting the local Colobus Conservation Centre." },
          { dayNumber: 3, title: "Wasini Island Dhow Safari", details: "Full day tour to Wasini. Sail on a traditional wooden dhow, swim with dolphins in Kisite Marine Park, and enjoy a Swahili crab lunch on the island." },
          { dayNumber: 4, title: "Kongo Mosque & River Sunset Cruise", details: "Morning spa session. In the late afternoon, take a traditional canoe ride along the Kongo river estuary to watch the sunset behind mangrove forests." },
          { dayNumber: 5, title: "Return to Nairobi", details: "Relax in the morning, do last-minute shopping, check out and catch your flight back to Nairobi." }
        ]
      },
      inclusions: {
        create: [
          { label: "Return flights (Wilson to Ukunda)", included: true },
          { label: "Wasini Island Dhow tour with seafood lunch", included: true },
          { label: "Daily Breakfast & Dinner", included: true },
          { label: "Airport transfers", included: true },
          { label: "Lunch on leisure days", included: false },
          { label: "Marine park entry fees ($20/visitor)", included: false }
        ]
      },
      dates: {
        create: [
          { startDate: new Date("2026-08-15T08:00:00Z"), endDate: new Date("2026-08-19T17:00:00Z"), capacity: 15, spotsLeft: 14 },
          { startDate: new Date("2026-10-05T08:00:00Z"), endDate: new Date("2026-10-09T17:00:00Z"), capacity: 15, spotsLeft: 15 }
        ]
      }
    }
  });

  const tripNaivasha = await prisma.trip.create({
    data: {
      destinationId: naivasha.id,
      title: "2 Days Lake Naivasha Wellness Escapade",
      slug: "2-days-lake-naivasha-wellness",
      summary: "Rejuvenate with a weekend boat safari, geothermal hot-spa swim, and organic nature walks.",
      description: "A fast weekend getaway to dust off Nairobi's work stress. Take a peaceful boat ride among hippos on Lake Naivasha, walk alongside zebras on Crescent Island, and soak in the natural hot springs of Hell's Gate. Focuses heavily on relaxation, good food, and organic views.",
      durationDays: 2,
      basePrice: 28000,
      currency: "KES",
      tripType: "Wellness Retreats",
      difficulty: "Easy",
      groupSizeMin: 4,
      groupSizeMax: 20,
      isFeatured: true,
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&q=80&w=800", alt: "Hell's Gate Naivasha" }
        ]
      },
      itineraries: {
        create: [
          { dayNumber: 1, title: "Lake Boat Safari & Crescent Island", details: "Drive to Naivasha. Board a motorboat for a birdwatching & hippo safari. Walk among giraffes, wildebeests, and zebras on Crescent Island. Stay at Enashipai." },
          { dayNumber: 2, title: "Hell's Gate Gorge hike & Geothermal Spa", details: "Hike or cycle in Hell's Gate National Park. Soak in the therapeutic warm waters of the Olkaria geothermal spa before driving back to Nairobi." }
        ]
      },
      inclusions: {
        create: [
          { label: "Transport in private safari van", included: true },
          { label: "Crescent Island walking safari entry", included: true },
          { label: "Boat safari fees", included: true },
          { label: "Olkaria Geothermal spa entry ticket", included: true },
          { label: "Bicycle hire in Hell's Gate", included: false }
        ]
      },
      dates: {
        create: [
          { startDate: new Date("2026-07-25T08:00:00Z"), endDate: new Date("2026-07-26T17:00:00Z"), capacity: 20, spotsLeft: 18 },
          { startDate: new Date("2026-08-22T08:00:00Z"), endDate: new Date("2026-08-23T17:00:00Z"), capacity: 20, spotsLeft: 20 }
        ]
      }
    }
  });

  const tripMtKenya = await prisma.trip.create({
    data: {
      destinationId: mtkenya.id,
      title: "4 Days Mount Kenya Summit Climb",
      slug: "4-days-mt-kenya-summit-climb",
      summary: "Conquer Point Lenana on Mount Kenya via the beautiful Sirimon Route, traversing forest and moorland landscapes.",
      description: "Summit Point Lenana (4,985m) on Africa's second highest mountain. The Sirimon route is highly scenic and offers a steady acclimation climb. Guided by experienced mountaneering guides and supported by porters, this is an excellent adventure for high-altitude climbing enthusiasts.",
      durationDays: 4,
      basePrice: 38000,
      currency: "KES",
      tripType: "Mountains",
      difficulty: "Challenging",
      groupSizeMin: 2,
      groupSizeMax: 10,
      isFeatured: false,
      images: {
        create: [
          { url: "https://images.unsplash.com/photo-1544085311-11a028465b03?auto=format&fit=crop&q=80&w=800", alt: "Mt Kenya snowy peaks" }
        ]
      },
      itineraries: {
        create: [
          { dayNumber: 1, title: "Sirimon Gate to Old Moses Camp", details: "Drive to Nanyuki, proceed to Sirimon Gate (2,650m). Hike 3-4 hours through the rain forest and bamboo zones to Old Moses camp (3,300m) for dinner." },
          { dayNumber: 2, title: "Old Moses to Shipton's Camp", details: "Hike up the Likii North Valley, crossing the Ontulili river. Proceed into the Mackinder's Valley to Shipton's Camp (4,200m) directly beneath the sheer rock walls of the peaks." },
          { dayNumber: 3, title: "Summit Point Lenana & Descent to Old Moses", details: "Wake up at 3:00 AM. Trek steep scree slopes to reach Point Lenana (4,985m) at sunrise. Catch panoramic views of Mt. Kilimanjaro, then descend to Shipton's for breakfast and continue down to Old Moses." },
          { dayNumber: 4, title: "Descend to Gate & Nairobi", details: "Hike 2 hours down from Old Moses to Sirimon Gate. Meet transfer vehicle and drive back to Nairobi, arriving in the evening." }
        ]
      },
      inclusions: {
        create: [
          { label: "Park entrance fees", included: true },
          { label: "Porters and professional mountain guides", included: true },
          { label: "All meals cooked at mountain camps", included: true },
          { label: "Bunkhouse stay on the mountain", included: true },
          { label: "Sleeping bag and mountain gear", included: false }
        ]
      },
      dates: {
        create: [
          { startDate: new Date("2026-08-01T08:00:00Z"), endDate: new Date("2026-08-04T17:00:00Z"), capacity: 10, spotsLeft: 10 },
          { startDate: new Date("2026-09-10T08:00:00Z"), endDate: new Date("2026-09-13T17:00:00Z"), capacity: 10, spotsLeft: 9 }
        ]
      }
    }
  });

  console.log("Seeding Trip Stay Options...");
  // Mara Trip Stays
  await prisma.tripStayOption.create({
    data: {
      tripId: tripMara.id,
      partnerStayId: maraStay.id,
      isIncluded: false,
      isOptional: true,
      extraCost: 18000,
    },
  });

  // Diani Trip Stays
  await prisma.tripStayOption.create({
    data: {
      tripId: tripDiani.id,
      partnerStayId: dianiStay.id,
      isIncluded: false,
      isOptional: true,
      extraCost: 25000,
    },
  });

  // Naivasha Trip Stays
  await prisma.tripStayOption.create({
    data: {
      tripId: tripNaivasha.id,
      partnerStayId: naivashaStay.id,
      isIncluded: true, // Lodge stay is already included in this wellness package!
      isOptional: false,
      extraCost: 0,
    },
  });

  console.log("Seeding Testimonials...");
  await prisma.testimonial.create({
    data: {
      name: "Sharon Wanjiku",
      location: "Nairobi, Kenya",
      rating: 5,
      message: "The 3 Days Maasai Mara safari was stellar! Clean Land Cruiser, great guides, and SWAY handled everything stress-free. Highlight of my year!",
      tripName: "3 Days Maasai Mara Wildebeest Safari",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
    },
  });

  await prisma.testimonial.create({
    data: {
      name: "David Cole",
      location: "London, UK",
      rating: 5,
      message: "Absolutely incredible experience in Diani Beach. The Sands at Nomad hotel was beautiful, and Kongo River at sunset is something I'll never forget.",
      tripName: "5 Days Diani Beach Tropical Holiday",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150",
    },
  });

  console.log("Database seeded successfully!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
