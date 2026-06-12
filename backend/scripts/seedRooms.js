const dotenv = require("dotenv");
const connectDB = require("../config/db");
const User = require("../models/User");
const Room = require("../models/Room");

dotenv.config();
connectDB();

const demoRooms = [
  {
    title: "Bright Single Room in Baneshwor",
    description:
      "A clean and bright single room suitable for tenants or working professionals. The room has good sunlight, regular water supply, and easy access to public transportation.",
    roomType: "single-room",
    rent: 12000,
    deposit: 12000,
    area: "Baneshwor",
    city: "Kathmandu",
    address: "New Baneshwor, near main road",
    nearbyLandmark: "Near Baneshwor Chowk",
    facilities: ["WiFi", "Water", "Kitchen", "Attached Bathroom"],
    preferredTenant: "anyone",
    availableFrom: "2026-06-20",
    images: [
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=1200&q=80",
    ],
    contactPhone: "9811111111",
    status: "approved",
    isAvailable: true,
  },
  {
    title: "Affordable Flat in Koteshwor",
    description:
      "A comfortable flat located in a peaceful area of Koteshwor. Suitable for a small family or working professionals. Includes kitchen space, water supply, and bike parking.",
    roomType: "flat",
    rent: 22000,
    deposit: 22000,
    area: "Koteshwor",
    city: "Kathmandu",
    address: "Koteshwor, near Balkumari bridge",
    nearbyLandmark: "Near Balkumari",
    facilities: ["Water", "Parking", "Kitchen", "Balcony"],
    preferredTenant: "family",
    availableFrom: "2026-07-01",
    images: [
      "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    ],
    contactPhone: "9811111111",
    status: "approved",
    isAvailable: true,
  },
  {
    title: "Furnished Apartment in Chabahil",
    description:
      "A well-maintained furnished apartment with modern facilities. Located near shops, public transport, and daily services. Best for working professionals.",
    roomType: "apartment",
    rent: 32000,
    deposit: 32000,
    area: "Chabahil",
    city: "Kathmandu",
    address: "Chabahil, near ring road",
    nearbyLandmark: "Near Chabahil Chowk",
    facilities: ["WiFi", "Water", "Parking", "Furnished", "Security"],
    preferredTenant: "working-professional",
    availableFrom: "2026-06-25",
    images: [
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80",
    ],
    contactPhone: "9811111111",
    status: "approved",
    isAvailable: true,
  },
  {
    title: "Shared Room Near Putalisadak",
    description:
      "Budget-friendly shared room in a central location. Good for people who want affordable rent and easy access to colleges, offices, and public transport.",
    roomType: "shared-room",
    rent: 7500,
    deposit: 7500,
    area: "Putalisadak",
    city: "Kathmandu",
    address: "Putalisadak, near main road",
    nearbyLandmark: "Near Star Mall",
    facilities: ["WiFi", "Water", "Kitchen"],
    preferredTenant: "tenant",
    availableFrom: "2026-06-18",
    images: [
      "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=1200&q=80",
    ],
    contactPhone: "9811111111",
    status: "approved",
    isAvailable: true,
  },
  {
    title: "Room with Balcony in Kalanki",
    description:
      "A peaceful room with balcony access, suitable for tenants looking for a quiet living space. The location has good access to transportation and nearby shops.",
    roomType: "single-room",
    rent: 10000,
    deposit: 10000,
    area: "Kalanki",
    city: "Kathmandu",
    address: "Kalanki, inside residential area",
    nearbyLandmark: "Near Kalanki Chowk",
    facilities: ["Water", "Balcony", "Kitchen", "Bike Parking"],
    preferredTenant: "anyone",
    availableFrom: "2026-07-05",
    images: [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=80",
    ],
    contactPhone: "9811111111",
    status: "pending",
    isAvailable: true,
  },
];

const seedRooms = async () => {
  try {
    let landlord = await User.findOne({ email: "demo.landlord@roomkhoj.com" });

    if (!landlord) {
      landlord = await User.create({
        fullName: "Demo Landlord",
        email: "demo.landlord@roomkhoj.com",
        phone: "9811111111",
        password: "123456",
        role: "landlord",
        isVerified: true,
      });
    }

    await Room.deleteMany({ landlord: landlord._id });

    const roomsWithLandlord = demoRooms.map((room) => ({
      ...room,
      landlord: landlord._id,
    }));

    await Room.insertMany(roomsWithLandlord);

    console.log("Demo rooms seeded successfully");
    console.log("Demo landlord email: demo.landlord@roomkhoj.com");
    console.log("Demo landlord password: 123456");

    process.exit();
  } catch (error) {
    console.error("Seed Rooms Error:", error);
    process.exit(1);
  }
};

seedRooms();
