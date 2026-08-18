import { NextApiRequest, NextApiResponse } from "next";

// Dummy data from RapidAPI example response
const dummyLocationData = [
  {
    id: "DEL.AIRPORT",
    type: "AIRPORT",
    name: "Delhi International Airport",
    code: "DEL",
    city: "DEL",
    cityName: "New Delhi",
    regionName: "Delhi NCR",
    country: "IN",
    countryName: "India",
    countryNameShort: "India",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/990311.jpg?k=ee9f7706bc2a2d3e283a3af1eb393441ef09e51cd8d4bcba5569a8ae9945b4e6&o=",
    distanceToCity: {
      value: 14.757868271664938,
      unit: "km",
    },
    parent: "DEL",
  },
  {
    id: "NYC.CITY",
    type: "CITY",
    name: "New York",
    code: "NYC",
    regionName: "New York",
    country: "US",
    countryName: "United States",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/977436.jpg?k=ee0baaf82d482fae02bcb8dda25be1abff1da43d187bbb26ae6b2f3c9b5f4e61&o=",
  },
  {
    id: "JFK.AIRPORT",
    type: "AIRPORT",
    name: "John F. Kennedy International Airport",
    code: "JFK",
    city: "NYC",
    cityName: "New York",
    regionName: "New York",
    country: "US",
    countryName: "United States",
    countryNameShort: "US",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/977436.jpg?k=ee0baaf82d482fae02bcb8dda25be1abff1da43d187bbb26ae6b2f3c9b5f4e61&o=",
    distanceToCity: {
      value: 21.381514773782005,
      unit: "km",
    },
    parent: "NYC",
  },
  {
    id: "EWR.AIRPORT",
    type: "AIRPORT",
    name: "Newark Liberty International Airport",
    code: "EWR",
    city: "NYC",
    cityName: "New York",
    region: "NJ",
    regionName: "New York",
    country: "US",
    countryName: "United States",
    countryNameShort: "US",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/977436.jpg?k=ee0baaf82d482fae02bcb8dda25be1abff1da43d187bbb26ae6b2f3c9b5f4e61&o=",
    distanceToCity: {
      value: 18.736453932482238,
      unit: "km",
    },
    parent: "NYC",
  },
  {
    id: "LGA.AIRPORT",
    type: "AIRPORT",
    name: "LaGuardia Airport",
    code: "LGA",
    city: "NYC",
    cityName: "New York",
    regionName: "New York",
    country: "US",
    countryName: "United States",
    countryNameShort: "US",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/977436.jpg?k=ee0baaf82d482fae02bcb8dda25be1abff1da43d187bbb26ae6b2f3c9b5f4e61&o=",
    distanceToCity: {
      value: 9.28775750350465,
      unit: "km",
    },
    parent: "NYC",
  },
  {
    id: "SYD.AIRPORT",
    type: "AIRPORT",
    name: "Sydney Kingsford Smith Airport",
    code: "SYD",
    city: "SYD",
    cityName: "Sydney",
    regionName: "New South Wales",
    country: "AU",
    countryName: "Australia",
    countryNameShort: "Australia",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/977458.jpg?k=c44825bafc9d3cefc524dc982c691aa5b97e6218761f2b26b811212806f1f508&o=",
    distanceToCity: {
      value: 7.8384264645051225,
      unit: "km",
    },
    parent: "SYD",
  },
  {
    id: "AKL.AIRPORT",
    type: "AIRPORT",
    name: "Auckland Airport",
    code: "AKL",
    city: "AKL",
    cityName: "Auckland",
    regionName: "Auckland Region",
    country: "NZ",
    countryName: "New Zealand",
    countryNameShort: "New Zealand",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/682129.jpg?k=128ff3f77991fbcc27e08579272e3142b26c0565e4ea5c5e9f52ceb3001f74c9&o=",
    distanceToCity: {
      value: 17.55107122110258,
      unit: "km",
    },
    parent: "AKL",
  },
  {
    id: "SPK.CITY",
    type: "CITY",
    name: "Sapporo",
    code: "SPK",
    regionName: "Hokkaido",
    country: "JP",
    countryName: "Japan",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/644137.jpg?k=9a4bfb398d53bb499bb201a19f73832e3edb173e94c0a8df25755c796656ff2e&o=",
  },
  {
    id: "CTS.AIRPORT",
    type: "AIRPORT",
    name: "New Chitose Airport",
    code: "CTS",
    city: "SPK",
    cityName: "Sapporo",
    regionName: "Hokkaido",
    country: "JP",
    countryName: "Japan",
    countryNameShort: "Japan",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/644137.jpg?k=9a4bfb398d53bb499bb201a19f73832e3edb173e94c0a8df25755c796656ff2e&o=",
    distanceToCity: {
      value: 40.43772342755492,
      unit: "km",
    },
    parent: "SPK",
  },
  {
    id: "BOS.AIRPORT",
    type: "AIRPORT",
    name: "Logan Airport",
    code: "BOS",
    city: "BOS",
    cityName: "Boston",
    regionName: "Massachusetts",
    country: "US",
    countryName: "United States",
    countryNameShort: "US",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/976694.jpg?k=2d9c7cfee16c559fd62fdc7cafb491f4b28494b99525fa00318186e6be96a202&o=",
    distanceToCity: {
      value: 3.435917755292242,
      unit: "km",
    },
    parent: "BOS",
  },
  {
    id: "NCL.AIRPORT",
    type: "AIRPORT",
    name: "Newcastle International Airport",
    code: "NCL",
    city: "NCL",
    cityName: "Newcastle upon Tyne",
    regionName: "Tyne and Wear",
    country: "GB",
    countryName: "United Kingdom",
    countryNameShort: "G.B.",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/687285.jpg?k=84f6f2377af1738b4ee29fccea1af65634fe4258712f96f54491c08f1d026a95&o=",
    distanceToCity: {
      value: 9.304203979978428,
      unit: "km",
    },
    parent: "NCL",
  },
  {
    id: "BUE.CITY",
    type: "CITY",
    name: "Buenos Aires",
    code: "BUE",
    country: "AR",
    countryName: "Argentina",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/664049.jpg?k=fd691141ae6bdd6048ca0095f5d9bec810f571654be41c9bd556d645a474b025&o=",
  },
  {
    id: "AEP.AIRPORT",
    type: "AIRPORT",
    name: "Jorge Newbery Airfield",
    code: "AEP",
    city: "BUE",
    cityName: "Buenos Aires",
    country: "AR",
    countryName: "Argentina",
    countryNameShort: "Argentina",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/664049.jpg?k=fd691141ae6bdd6048ca0095f5d9bec810f571654be41c9bd556d645a474b025&o=",
    distanceToCity: {
      value: 6.156122771135648,
      unit: "km",
    },
    parent: "BUE",
  },
  // Additional locations for better search results
  {
    id: "LAX.AIRPORT",
    type: "AIRPORT",
    name: "Los Angeles International Airport",
    code: "LAX",
    city: "LAX",
    cityName: "Los Angeles",
    regionName: "California",
    country: "US",
    countryName: "United States",
    countryNameShort: "US",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/976775.jpg?k=e4bfabfe9f6dc85fa2c4b8de5e3b0e21c4e00c30c3b10b7eabc41e70e6a88086&o=",
    distanceToCity: {
      value: 18.5,
      unit: "km",
    },
    parent: "LAX",
  },
  {
    id: "LHR.AIRPORT",
    type: "AIRPORT",
    name: "Heathrow Airport",
    code: "LHR",
    city: "LON",
    cityName: "London",
    regionName: "England",
    country: "GB",
    countryName: "United Kingdom",
    countryNameShort: "UK",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/682162.jpg?k=bf7cd14da8e6fec00e53e9b0c95d6e18dd5e2ac1e5c9b0b0f3c93e7ae23e2d9e&o=",
    distanceToCity: {
      value: 25.5,
      unit: "km",
    },
    parent: "LON",
  },
  {
    id: "DXB.AIRPORT",
    type: "AIRPORT",
    name: "Dubai International Airport",
    code: "DXB",
    city: "DXB",
    cityName: "Dubai",
    regionName: "Dubai",
    country: "AE",
    countryName: "United Arab Emirates",
    countryNameShort: "UAE",
    photoUri:
      "https://q-xx.bstatic.com/xdata/images/city/square150/688843.jpg?k=0e5c15bd7c7b5b1f5a6a5b1f5a6a5b1f5a6a5b1f5a6a5b1f5a6a5b1f5a6a5b1f&o=",
    distanceToCity: {
      value: 5.5,
      unit: "km",
    },
    parent: "DXB",
  },
];

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { query: urlQuery } = req;
  const searchQuery = (urlQuery.query as string)?.toLowerCase() || "";

  // Simulate API delay (500ms to 1.5s)
  const delay = Math.random() * 1000 + 500;
  await new Promise((resolve) => setTimeout(resolve, delay));

  try {
    // Filter data based on search query
    const filteredData = dummyLocationData.filter((location) => {
      if (!searchQuery) return true;

      const searchFields = [
        location.name,
        location.cityName,
        location.code,
        location.countryName,
        location.regionName,
      ]
        .filter((field) => field)
        .map((field) => field.toLowerCase());

      return searchFields.some((field) => field.includes(searchQuery));
    });

    // Return response in the expected format
    const response = {
      status: true,
      message: "Success",
      timestamp: Date.now(),
      data: filteredData.slice(0, 10), // Limit to 10 results
    };

    res.status(200).json(response);
  } catch (error) {
    console.error("Rapid search locations API error:", error);
    res.status(500).json({
      status: false,
      message: "Internal server error",
      timestamp: Date.now(),
      data: [],
    });
  }
}
