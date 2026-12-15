// Generate a deadline on the number of days remaining
function createDeadline(days) {
    const date = new Date();
    date.setDate(date.getDate() + days)
    return date.toISOString();
}

const mockProjects = [
    {
        id: 1,
        name: "Community Library Van",
        creatorName: "Amina N",
        description: "A mobile library bringing books to local communities.",
        imageUrl: "",
        placeholderColor: "#CFE5DD",
        amountRaised: 62000,
        goalAmount: 100000,
        deadline: createDeadline(12),
        status: "active",
        progressPercent: 62,
    },
    {
        id: 2,
        name: "Short Film: Nairobi Nights",
        creatorName: "Kevin O.",
        description: "An independent short film about life in Nairobi.",
        imageUrl: "",
        placeholderColor: "#F5E4B8",
        amountRaised: 70000,
        goalAmount: 200000,
        deadline: createDeadline(24),
        status: "active",
        progressPercent: 35,
    },
    {
        id: 3,
        name: "Solar Dryer for Farmers",
        creatorName: "Grace M.",
        description: "A solar-powered dryer to help farmers preserve produce.",
        imageUrl: "",
        placeholderColor: "#D7DDF0",
        amountRaised: 44000,
        goalAmount: 50000,
        deadline: createDeadline(3),
        status: "active",
        progressPercent: 88,
    },
    {
        id: 4,
        name: "Kids Coding Club",
        creatorName: "Brian K.",
        description: "Teaching children programming and technology skills.",
        imageUrl: "",
        placeholderColor: "#F3D3CF",
        amountRaised: 10000,
        goalAmount: 50000,
        deadline: createDeadline(30),
        status: "active",
        progressPercent: 20,
    },
    {
        id: 5,
        name: "Handmade Sandals Startup",
        creatorName: "Faith N.",
        description: "Supporting a local handmade footwear business.",
        imageUrl: "",
        placeholderColor: "#E0EAC7",
        amountRaised: 76500,
        goalAmount: 150000,
        deadline: createDeadline(18),
        status: "active",
        progressPercent: 51,
    },
    {
        id: 6,
        name: "Debut Album: Mtaani",
        creatorName: "Otieno J.",
        description: "Funding the production of an independent music album.",
        imageUrl: "",
        placeholderColor: "#E4D8EE",
        amountRaised: 111000,
        goalAmount: 150000,
        deadline: createDeadline(9),
        status: "active",
        progressPercent: 74,
    },
];

export default mockProjects;