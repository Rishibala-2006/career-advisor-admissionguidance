const collegesData = [
  {
    name: "IIT Bombay",
    location: "Mumbai",
    type: "Government",
    examAccepted: ["JEE"],
    courses: [
      {
        name: "Computer Science",
        cutoffScore: 98.5,
        fees: 250000,
        duration: "4 years",
      },
      {
        name: "Mechanical Engineering",
        cutoffScore: 95.2,
        fees: 240000,
        duration: "4 years",
      },
    ],
    ranking: 1,
    website: "www.iitb.ac.in",
  },
  {
    name: "NIT Trichy",
    location: "Tiruchirappalli",
    type: "Government",
    examAccepted: ["JEE"],
    courses: [
      {
        name: "Computer Science",
        cutoffScore: 96.2,
        fees: 180000,
        duration: "4 years",
      },
      {
        name: "Electronics",
        cutoffScore: 94.5,
        fees: 175000,
        duration: "4 years",
      },
    ],
    ranking: 8,
    website: "www.nitt.edu",
  },
  {
    name: "AIIMS Delhi",
    location: "Delhi",
    type: "Government",
    examAccepted: ["NEET"],
    courses: [
      { name: "MBBS", cutoffScore: 99.8, fees: 15000, duration: "5.5 years" },
    ],
    ranking: 1,
    website: "www.aiims.edu",
  },
];

module.exports = collegesData;
