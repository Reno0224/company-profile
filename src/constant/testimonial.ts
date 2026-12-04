type TestimonialsItems = {
  id: number;
  name: string;
  position: string;
  company: string;
  message: string;
  avatar?: string;
  rating?: number;
};

export const TestimonialsData: TestimonialsItems[] = [
  {
    id: 1,
    name: "Sarah Tan",
    position: "Product Manager",
    company: "Finoate",
    message:
      "“The team delivered exactly what we needed — on time and with outstanding quality. Their attention to detail and communication were top-notch.”",
    avatar: "/src/assets/avatar/ava2.png",
    rating: 5,
  },
  {
    id: 2,
    name: "Emily Chen",
    position: "Marketing Head",
    company: "Tech Solution",
    message:
      "“Working with this team was a game-changer for our project. They understood our vision and turned it into reality efficiently and effectively.”",
    avatar: "/src/assets/avatar/ava3.png",
    rating: 5,
  },
  {
    id: 3,
    name: "John Lee",
    position: "Director",
    company: "Innovative Corp",
    message:
      "“Working with this team was a game-changer for our project. They understood our vision and turned it into reality efficiently and effectively.”",
    avatar: "/src/assets/avatar/ava1.png",
    rating: 5,
  },
];
