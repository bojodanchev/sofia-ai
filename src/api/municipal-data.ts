import { MunicipalData, MunicipalService } from "../types/chat";

// Mock municipal data for Sofia - in production this would come from data.eGov.bg APIs
export const sofiaServices: MunicipalService[] = [
  {
    id: "birth-certificate",
    name: "Удостоверение за раждане",
    nameEn: "Birth Certificate",
    description: "Издаване на удостоверение за раждане",
    descriptionEn: "Issuance of birth certificate",
    category: "Документи",
    contactInfo: {
      phone: "02/9155 155",
      address: "ул. Московска 5, София",
      workingHours: "Понеделник-Петък: 08:30-17:30",
    },
    requirements: [
      "Лична карта или паспорт",
      "Заявление по образец",
      "Такса 6 лв."
    ],
    documents: ["Заявление", "Документ за самоличност"],
    fees: "6 лв.",
    onlineAvailable: true,
  },
  {
    id: "building-permit",
    name: "Разрешение за строеж",
    nameEn: "Building Permit",
    description: "Издаване на разрешение за строеж",
    descriptionEn: "Issuance of building permit",
    category: "Строителство",
    contactInfo: {
      phone: "02/9155 155",
      address: "бул. Княгиня Мария Луиза 6, София",
      workingHours: "Понеделник-Петък: 08:30-17:30",
    },
    requirements: [
      "Проект за строеж",
      "Документи за собственост",
      "Заявление по образец"
    ],
    documents: ["Архитектурен проект", "Акт за собственост", "Заявление"],
    fees: "Според вида строеж",
    onlineAvailable: false,
  },
  {
    id: "waste-collection",
    name: "График за събиране на отпадъци",
    nameEn: "Waste Collection Schedule",
    description: "Информация за график на събиране на битови отпадъци",
    descriptionEn: "Information about household waste collection schedule",
    category: "Околна среда",
    contactInfo: {
      phone: "0700 17 777",
      workingHours: "24/7",
    },
    requirements: [],
    documents: [],
    fees: "Безплатно",
    onlineAvailable: true,
  },
  {
    id: "parking-permit",
    name: "Разрешение за паркиране",
    nameEn: "Parking Permit",
    description: "Издаване на разрешение за паркиране в синя зона",
    descriptionEn: "Issuance of blue zone parking permit",
    category: "Транспорт",
    contactInfo: {
      phone: "02/9155 155",
      address: "различни локации в София",
      workingHours: "Понеделник-Петък: 08:30-17:30",
    },
    requirements: [
      "Документи за автомобила",
      "Документ за адрес",
      "Лична карта"
    ],
    documents: ["Свидетелство за регистрация", "Документ за постоянен адрес"],
    fees: "240 лв. годишно",
    onlineAvailable: true,
  },
];

export const sofiaMunicipalData: MunicipalData = {
  services: sofiaServices,
  contacts: {
    emergency: "112",
    generalInfo: "02/9155 155",
    mayorOffice: "02/9155 101",
  },
  districts: [
    {
      id: "vitosha",
      name: "Витоша",
      nameEn: "Vitosha",
      mayorName: "Тодор Чобанов",
      address: "бул. Черни връх 47",
      phone: "02/8155 300",
    },
    {
      id: "lozenets",
      name: "Лозенец",
      nameEn: "Lozenets", 
      mayorName: "Константин Павлов",
      address: "ул. Кричим 34",
      phone: "02/8155 400",
    },
    {
      id: "sredets",
      name: "Средец",
      nameEn: "Sredets",
      mayorName: "Трайчо Трайков",
      address: "ул. Раковски 108А",
      phone: "02/8155 500",
    },
  ],
  publicTransport: {
    busLines: ["1", "2", "4", "5", "6", "7", "8", "9", "10", "11", "12"],
    metroLines: ["М1", "М2", "М3", "М4"],
    tramLines: ["3", "5", "6", "7", "8", "10", "11", "12", "18", "19", "20", "22"],
  },
  wasteCollection: {
    schedule: [
      {
        district: "Център",
        days: ["Понеделник", "Сряда", "Петък"],
        time: "06:00-14:00",
      },
      {
        district: "Витоша",
        days: ["Вторник", "Четвъртък", "Събота"],
        time: "06:00-14:00",
      },
      {
        district: "Лозенец",
        days: ["Понеделник", "Сряда", "Петък"],
        time: "07:00-15:00",
      },
    ],
  },
};

export const searchServices = (query: string): MunicipalService[] => {
  const lowercaseQuery = query.toLowerCase();
  return sofiaServices.filter(
    (service) =>
      service.name.toLowerCase().includes(lowercaseQuery) ||
      service.nameEn.toLowerCase().includes(lowercaseQuery) ||
      service.description.toLowerCase().includes(lowercaseQuery) ||
      service.category.toLowerCase().includes(lowercaseQuery)
  );
};

export const getServiceById = (id: string): MunicipalService | undefined => {
  return sofiaServices.find((service) => service.id === id);
};

export const getServicesByCategory = (category: string): MunicipalService[] => {
  return sofiaServices.filter((service) => service.category === category);
};