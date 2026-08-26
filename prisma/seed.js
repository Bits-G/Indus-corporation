const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const projects = [
  {
    title: "Sea Facing Residences",
    location: "Dubai Marina",
    type: "Residential",
    price: "AED 1.8M onwards",
    beds: "1-3 BR",
    area: "750 - 2100 sqft",
    desc: "Luxury sea-facing apartments with panoramic Arabian Gulf views and resort-style amenities.",
    image: "/images/projects/marina.jpg",
  },
  {
    title: "Downtown Skyline Towers",
    location: "Downtown Dubai",
    type: "Residential",
    price: "AED 2.4M onwards",
    beds: "2-4 BR",
    area: "1100 - 3200 sqft",
    desc: "Premium residences steps away from Burj Khalifa and Dubai Mall.",
    image: "/images/projects/downtown.jpg",
  },
  {
    title: "Business Bay Corporate Suites",
    location: "Business Bay",
    type: "Commercial",
    price: "AED 950K onwards",
    beds: "Office Units",
    area: "400 - 1800 sqft",
    desc: "Modern commercial & corporate spaces for growing businesses in Dubai's finance hub.",
    image: "/images/projects/business-bay.jpg",
  },
  {
    title: "Palm Vista Villas",
    location: "Palm Jumeirah",
    type: "Residential",
    price: "AED 6.5M onwards",
    beds: "4-6 BR",
    area: "4500 - 8200 sqft",
    desc: "Exclusive beachfront villas offering unmatched privacy and iconic island living.",
    image: "/images/projects/palm-vista.jpg",
  },
  {
    title: "JVC Urban Homes",
    location: "Jumeirah Village Circle",
    type: "Residential",
    price: "AED 720K onwards",
    beds: "Studio-2 BR",
    area: "400 - 1200 sqft",
    desc: "Affordable, family-friendly apartments in one of Dubai's fastest-growing communities.",
    image: "/images/projects/jvc.jpg",
  },
  {
    title: "Sharjah Corporate Hub",
    location: "Sharjah Publishing City",
    type: "Corporate",
    price: "AED 550K onwards",
    beds: "Office & Retail",
    area: "300 - 2500 sqft",
    desc: "Strategic free zone offices and retail units for regional & international companies.",
    image: "/images/projects/sharjah-hub.jpg",
  },
];

const testimonials = [
  { name: "Rajesh Mehta", location: "Mumbai, India", rating: 5, text: "Indus Corporation made investing in Dubai real estate incredibly smooth. Their team guided me through every step, from property selection to final handover. Truly professional service." },
  { name: "Ayesha Khan", location: "Karachi, Pakistan", rating: 5, text: "As an overseas buyer, I was worried about the process, but the team handled everything remotely with virtual tours and clear documentation support. Highly recommend them." },
  { name: "Daniel Fernandes", location: "Singapore", rating: 5, text: "Excellent market knowledge and honest advice. They helped me find a commercial space in Business Bay that perfectly fit my company's needs and budget." },
  { name: "Priya Nair", location: "Dubai, UAE", rating: 4, text: "Great experience working with Indus Corporation for my sea-facing apartment purchase in Dubai Marina. Responsive team and transparent throughout the process." },
  { name: "Mohammed Al Farsi", location: "Abu Dhabi, UAE", rating: 5, text: "Professional, reliable and always available to answer questions. They found me a corporate office in Sharjah Publishing City that matched exactly what I was looking for." },
  { name: "Lisa Tan", location: "Hong Kong", rating: 5, text: "One of the best real estate consultancies I've worked with in Dubai. Their end-to-end support gave me total peace of mind as a first-time international investor." },
];

async function main() {
  await prisma.project.deleteMany();
  await prisma.testimonial.deleteMany();

  await prisma.project.createMany({ data: projects });
  await prisma.testimonial.createMany({ data: testimonials });

  console.log("Seed complete: 6 projects, 6 testimonials added.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
