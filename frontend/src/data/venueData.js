const cities = [
  "Mumbai",
  "Chennai",
  "Bangalore",
  "Udaipur",
  "Delhi",
  "Jaipur",
  "Madurai",
  "Coimbatore",
  "Trichy",
  "Salem",
  "Tirunelveli",
  "Mysore",
  "Mangalore",
  "Hubli",
  "Kochi",
  "Trivandrum",
  "Lucknow",
  "Kanpur",
  "Varanasi",
  "Agra",
  "Prayagraj",
  "Jodhpur",
  "Bhopal",
  "Indore",
  "Chandigarh",
  "Amritsar",
  "Ludhiana",
  "Dehradun",
  "Haridwar",
  "Shimla",
  "Manali",
  "Srinagar",
  "Jammu",
  "Patna",
];

const venueNameParts = [
  "Royal",
  "Grand",
  "Elite",
  "Imperial",
  "Golden",
  "Emerald",
  "Sapphire",
  "Crown",
  "Lotus",
  "Heritage",
];

const venueTypeParts = [
  "Hall",
  "Banquet",
  "Convention Center",
  "Ballroom",
  "Palace Venue",
  "Celebration Hall",
  "Grand Venue",
  "Event Palace",
  "Luxury Hall",
  "Royal Court",
];

const capacities = [100, 150, 200, 250, 300, 400, 500, 650, 800, 1000];
const basePrices = [5000, 7000, 9000, 12000, 15000, 22000, 32000, 50000, 75000, 110000];
const ratings = [4.2, 4.3, 4.4, 4.5, 4.6, 4.6, 4.7, 4.8, 4.9, 5.0];
const reviews = [120, 150, 180, 210, 240, 280, 320, 380, 450, 520];

let id = 1;

const venueData = cities.flatMap((city, cityIndex) =>
  capacities.map((capacity, index) => ({
    id: id++,
    name: `${city} ${venueNameParts[index]} ${venueTypeParts[index]}`,
    city,
    pricePerDay: basePrices[index] + cityIndex * 500,
    capacity,
    rating: ratings[index],
    reviews: reviews[index] + cityIndex * 3,
  }))
);

export default venueData;