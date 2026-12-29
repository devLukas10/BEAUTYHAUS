export type Service = {
  id: string;
  name: string;
  category: string;
  description: string;
  duration: number;
  price: number;
  image: string;
};

export const services: Service[] = [
  {
    id: "manicure",
    name: "Manicure",
    category: "Unhas",
    description: "Cuidado completo das unhas, cutículas e acabamento à sua escolha.",
    duration: 60,
    price: 7000,
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "pedicure",
    name: "Pedicure + gel",
    category: "Unhas",
    description: "Cuidado das unhas dos pés, esmaltação em gel e hidratação.",
    duration: 75,
    price: 9000,
    image: "/images/pedicure.png",
  },
  {
    id: "tattoo",
    name: "Tatuagem fine line",
    category: "Arte corporal",
    description: "Desenho delicado e personalizado com materiais esterilizados.",
    duration: 90,
    price: 22000,
    image: "https://images.unsplash.com/photo-1598371839696-5c5bb00bdc28?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "wig",
    name: "Aplicação de peruca",
    category: "Cabelo",
    description: "Instalação e acabamento personalizado para um resultado natural.",
    duration: 120,
    price: 25000,
    image: "/images/perucas.png",
  },
  {
    id: "lashes",
    name: "Aplicação de pestanas",
    category: "Olhar",
    description: "Aplicação confortável com efeito adaptado ao seu olhar.",
    duration: 90,
    price: 16000,
    image: "/images/pestanas.png",
  },
  {
    id: "braids",
    name: "Tranças africanas",
    category: "Cabelo",
    description: "Tranças africanas tradicionais e contemporâneas com acabamento cuidadoso.",
    duration: 180,
    price: 30000,
    image: "https://images.unsplash.com/photo-1648010035195-6b0a56e14667?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "makeup",
    name: "Maquiagem",
    category: "Beleza",
    description: "Maquiagem para eventos, ocasiões especiais ou para realçar o dia.",
    duration: 75,
    price: 18000,
    image: "/images/maquiagem.png",
  },
  {
    id: "cut",
    name: "Corte signature",
    category: "Cabelo",
    description: "Corte personalizado, lavagem e styling final.",
    duration: 75,
    price: 8500,
    image: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85",
  },
  {
    id: "care",
    name: "Tratamento capilar",
    category: "Tratamentos",
    description: "Hidratação profunda com ativos profissionais.",
    duration: 60,
    price: 12000,
    image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85",
  },
];

export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-AO", {
    style: "currency",
    currency: "AOA",
    maximumFractionDigits: 0,
  }).format(value);
