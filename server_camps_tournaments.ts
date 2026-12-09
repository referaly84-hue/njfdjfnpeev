import type { Express, Response } from "express";

export type CampSeasonType = "winter" | "summer";
export type CampTransportMode =
  | "club_bus"
  | "train_coupe"
  | "train_sv"
  | "flight_regular"
  | "flight_business"
  | "flight_charter";
export type CampHotelTier = "sport_3" | "business_4" | "resort_5" | "elite_villa";
export type CampPitchTier = "standard_pitch" | "pro_complex" | "elite_center";
export type CampCateringTier = "sport_buffet" | "club_chef";
export type CampMedicalTier = "standard_med" | "physio_pro" | "cryo_altitude";
export type CampFocusId = "fitness" | "tactics" | "recovery" | "acclimatization";

export interface CampDestinationPreset {
  id: string;
  country: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
  tz: number;
  climateNote: string;
  recommendedSeasons: CampSeasonType[];
  priceIndex: number; // 0.85 .. 1.55
  domesticRail?: boolean;
  hotels: {
    sport_3: string;
    business_4: string;
    resort_5: string;
    elite_villa: string;
  };
  pitchComplex: string;
  altitudeM?: number;
}

export interface TrainingCampRecord {
  id: string;
  teamId: string;
  season: string;
  campType: CampSeasonType;
  title: string;
  country: string;
  city: string;
  region: string;
  isCustomPlace: boolean;
  lat: number;
  lon: number;
  tz: number;
  originCity: string;
  distKm: number;
  timezoneShiftH: number;
  startDate: string;
  endDate: string;
  nights: number;
  transport: CampTransportMode;
  hotelTier: CampHotelTier;
  hotelName: string;
  pitchTier: CampPitchTier;
  cateringTier: CampCateringTier;
  medicalTier: CampMedicalTier;
  focus: CampFocusId;
  playerIds: string[];
  excludedPlayers: { id: string; reason: string }[];
  staffCount: number;
  totalPeople: number;
  breakdown: {
    transportCost: number;
    hotelCost: number;
    pitchCost: number;
    cateringCost: number;
    medicalCost: number;
    localTransferCost: number;
  };
  totalCost: number;
  paidAmount: number;
  status: "planned" | "active" | "completed" | "cancelled";
  note?: string;
  createdAt: string;
  updatedAt: string;
  cancelledAt?: string;
  refundedAmount?: number;
}

export type TournamentInviteStatus = "pending" | "accepted" | "declined";
export type TournamentTravelMode =
  | "from_camp"
  | "club_bus"
  | "train_coupe"
  | "train_sv"
  | "flight_regular"
  | "flight_business"
  | "flight_charter";

export interface TournamentInvitationRecord {
  teamId: string;
  status: TournamentInviteStatus;
  invitedAt: string;
  respondedAt: string | null;
  declineReason?: string;
  autoAccepted?: boolean;
  travelPlan: {
    mode: TournamentTravelMode;
    hotelTier: CampHotelTier | "camp_hotel";
    hotelName: string;
    squadPlayerIds: string[];
    staffCount: number;
    linkedCampId: string | null;
    originCity: string;
    destCity: string;
    destCountry: string;
    distKm: number;
    nights: number;
    breakdown: {
      transportCost: number;
      hotelCost: number;
      localLogisticsCost: number;
    };
    totalCost: number;
    paidAmount: number;
    bookedAt: string;
  } | null;
}

export interface CampsTournamentsContext {
  getDb: () => any;
  save: () => void;
  S: () => string;
  getCurrentGameDate: () => string;
  team: (id: string) => any;
  tn: (id: string) => string;
  teamLogo: (id: string) => string;
  player: (id: string) => any;
  rosterOf: (tid: string) => any[];
  squadOf: (tid: string) => any[];
  isAvail: (p: any, date: string, comp?: any, forTid?: any) => boolean;
  unavailText: (p: any, date: string, comp?: any, forTid?: any) => string;
  getStaffForTeam: (tid: string) => any[];
  isClubOwned: (tid: string) => boolean;
  assignReferee: (fxObj: any) => void;
  addDays: (iso: string, delta: number) => string;
  shuffle: <T>(arr: T[], rnd?: () => number) => T[];
  needClub: any;
  admin: any;
  fail: (res: Response, msg: string, code?: number) => void;
  uid: () => string;
  esc: (s: any) => string;
  cleanTxt: (s: any, max?: number) => string;
  compName: (id: string) => string;
}

export const CAMP_DESTINATIONS: CampDestinationPreset[] = [
  // Турция и Средиземноморье
  {
    id: "tr_belek",
    country: "Турция",
    city: "Белек",
    region: "Турция · Анталийское побережье",
    lat: 36.86,
    lon: 31.05,
    tz: 3,
    climateNote: "Мягкая зима +14…+18 °C, идеальный газон, более 50 футбольных полей FIFA",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.0,
    hotels: {
      sport_3: "Fanatic Tour Sport Base 3*",
      business_4: "Titanic Deluxe Sports Wing 4*",
      resort_5: "Regnum Carya Golf & Spa Resort 5*",
      elite_villa: "Maxx Royal Belek Golf Resort (Villas)",
    },
    pitchComplex: "Gloria Sports Arena / Cornelia Pitch Complex",
  },
  {
    id: "tr_antalya",
    country: "Турция",
    city: "Анталья",
    region: "Турция · Средиземное море",
    lat: 36.89,
    lon: 30.71,
    tz: 3,
    climateNote: "Тёплый приморский климат, широкий выбор спарринг-партнёров из РПЛ и Европы",
    recommendedSeasons: ["winter"],
    priceIndex: 0.95,
    hotels: {
      sport_3: "Miracle Sport Hotel 3*",
      business_4: "Limak Lara De Luxe 4*",
      resort_5: "Titanic Mardan Palace 5*",
      elite_villa: "Cullinan Belek Private Wing 5*",
    },
    pitchComplex: "Antalya Football Center",
  },
  {
    id: "tr_side",
    country: "Турция",
    city: "Сиде",
    region: "Турция · Анталийское побережье",
    lat: 36.77,
    lon: 31.39,
    tz: 3,
    climateNote: "Спокойная курортная зона для изолированной работы над физикой",
    recommendedSeasons: ["winter"],
    priceIndex: 0.9,
    hotels: {
      sport_3: "Emirhan Sport Base 3*",
      business_4: "Arslan Zeki Demirci Hotel 4*",
      resort_5: "Sueno Hotels Beach Side 5*",
      elite_villa: "Barut Hemera Private Suites 5*",
    },
    pitchComplex: "Arslan Zeki Demirci Spor Kompleksi",
  },
  {
    id: "cy_ayia_napa",
    country: "Кипр",
    city: "Айя-Напа",
    region: "Европа · Восточное Средиземноморье",
    lat: 34.99,
    lon: 34.0,
    tz: 2,
    climateNote: "Солнечная зима +16…+19 °C, 12 муниципальных натуральных полей",
    recommendedSeasons: ["winter"],
    priceIndex: 0.98,
    hotels: {
      sport_3: "Napa Plaza Sport 3*",
      business_4: "Adams Beach Hotel 4*",
      resort_5: "Grecian Bay Hotel 5*",
      elite_villa: "Alion Beach Executive Wing 5*",
    },
    pitchComplex: "Ayia Napa Municipality Football Fields",
  },
  // ОАЭ и Катар
  {
    id: "ae_abu_dhabi",
    country: "ОАЭ",
    city: "Абу-Даби",
    region: "Ближний Восток · Персидский залив",
    lat: 24.45,
    lon: 54.38,
    tz: 4,
    climateNote: "Сухое зимнее тепло +22…+25 °C, инфраструктура мирового уровня и зимние кубки",
    recommendedSeasons: ["winter"],
    priceIndex: 1.32,
    hotels: {
      sport_3: "Aloft Abu Dhabi Sport 3*",
      business_4: "Erth Abu Dhabi Resort 4*",
      resort_5: "Emirates Palace Mandarin Oriental 5*",
      elite_villa: "Saadiyat Rotana Private Villas 5*",
    },
    pitchComplex: "Zayed Sports City / Al Nahyan Complex",
  },
  {
    id: "ae_dubai",
    country: "ОАЭ",
    city: "Дубай",
    region: "Ближний Восток · Персидский залив",
    lat: 25.2,
    lon: 55.27,
    tz: 4,
    climateNote: "Топ-комплексы Jebel Ali и Nad Al Sheba, частые спарринги с европейскими клубами",
    recommendedSeasons: ["winter"],
    priceIndex: 1.38,
    hotels: {
      sport_3: "JA Lake View Sport 3*",
      business_4: "JA Beach Hotel 4*",
      resort_5: "JA Palm Tree Court 5*",
      elite_villa: "Bulgari Resort / Nad Al Sheba Complex",
    },
    pitchComplex: "JA Sports Centre & Nad Al Sheba Complex",
  },
  {
    id: "qa_doha",
    country: "Катар",
    city: "Доха",
    region: "Ближний Восток · Катар",
    lat: 25.29,
    lon: 51.53,
    tz: 3,
    climateNote: "Академия Aspire с климат-контролем и спортивной клиникой Aspetar",
    recommendedSeasons: ["winter"],
    priceIndex: 1.42,
    hotels: {
      sport_3: "Torch Doha Athlete Wing 4*",
      business_4: "Al Aziziyah Boutique Hotel 4*",
      resort_5: "The Torch Doha / Marsa Malaz Kempinski 5*",
      elite_villa: "Al Messila Luxury Resort & Spa 5*",
    },
    pitchComplex: "Aspire Zone & Aspetar Sports Complex",
  },
  // Испания и Португалия
  {
    id: "es_marbella",
    country: "Испания",
    city: "Марбелья",
    region: "Западная Европа · Коста-дель-Соль",
    lat: 36.51,
    lon: -4.88,
    tz: 1,
    climateNote: "Эталонные поля Marbella Football Center, мягкий климат и топ-спарринги",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.25,
    hotels: {
      sport_3: "H10 Andalucía Plaza 3*",
      business_4: "Meliá Marbella Banús 4*",
      resort_5: "The Westin La Quinta Golf Resort 5*",
      elite_villa: "Puente Romano Beach Resort 5*",
    },
    pitchComplex: "Marbella Football Center",
  },
  {
    id: "es_la_manga",
    country: "Испания",
    city: "Ла-Манга",
    region: "Западная Европа · Мурсия",
    lat: 37.64,
    lon: -0.71,
    tz: 1,
    climateNote: "Закрытый футбольный кластер на 8 полей вдали от городской суеты",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.15,
    hotels: {
      sport_3: "Las Lomas Village 3*",
      business_4: "Grand Hyatt La Manga Club 4*",
      resort_5: "Príncipe Felipe La Manga Resort 5*",
      elite_villa: "La Manga Private Team Residence",
    },
    pitchComplex: "La Manga Club Football Centre",
  },
  {
    id: "pt_algarve",
    country: "Португалия",
    city: "Фару",
    region: "Западная Европа · Алгарве",
    lat: 37.02,
    lon: -7.93,
    tz: 0,
    climateNote: "Атлантический бриз, турнир Atlantic Cup и идеальные газоны Quinta do Lago",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.18,
    hotels: {
      sport_3: "Browns Sports Resort 3*",
      business_4: "The Magnolia Hotel 4*",
      resort_5: "Conrad Algarve / Pine Cliffs 5*",
      elite_villa: "Wyndham Grand Algarve Residence 5*",
    },
    pitchComplex: "The Campus Quinta do Lago",
  },
  // Альпы и Европа (лето)
  {
    id: "at_seefeld",
    country: "Австрия",
    city: "Зеефельд",
    region: "Центральная Европа · Тирольские Альпы",
    lat: 47.33,
    lon: 11.19,
    tz: 1,
    altitudeM: 1180,
    climateNote: "Летнее среднегорье (1180 м), прохлада +18…+22 °C и сильные спарринги",
    recommendedSeasons: ["summer"],
    priceIndex: 1.28,
    hotels: {
      sport_3: "Alpenpark Sport Resort 3*",
      business_4: "Kaltschmid Familotel & Sport 4*",
      resort_5: "Astoria Resort Seefeld 5*",
      elite_villa: "Interalpen-Hotel Tyrol 5*",
    },
    pitchComplex: "Seefeld Arena & Mösern Training Pitch",
  },
  {
    id: "at_bad_tatzmannsdorf",
    country: "Австрия",
    city: "Бад-Тацмансдорф",
    region: "Центральная Европа · Бургенланд",
    lat: 47.33,
    lon: 16.23,
    tz: 1,
    climateNote: "Классическая летняя база клубов РПЛ и сборных в Австрии",
    recommendedSeasons: ["summer"],
    priceIndex: 1.22,
    hotels: {
      sport_3: "Sportcampus Burgenland 3*",
      business_4: "Reduce Hotel Vital 4*",
      resort_5: "AVITA Resort Bad Tatzmannsdorf 5*",
      elite_villa: "Reiters Supreme 5*",
    },
    pitchComplex: "Fussballarena Bad Tatzmannsdorf",
  },
  {
    id: "ch_bad_ragaz",
    country: "Швейцария",
    city: "Бад-Рагац",
    region: "Центральная Европа · Швейцарские Альпы",
    lat: 47.0,
    lon: 9.5,
    tz: 1,
    altitudeM: 520,
    climateNote: "Элитный термально-восстановительный комплекс в предгорьях Альп",
    recommendedSeasons: ["summer"],
    priceIndex: 1.5,
    hotels: {
      sport_3: "Sorell Hotel Tamina 3*",
      business_4: "Schloss Ragaz Sport 4*",
      resort_5: "Grand Resort Bad Ragaz 5*",
      elite_villa: "Grand Resort Spa Suites 5*",
    },
    pitchComplex: "Sportanlage Ri-Au",
  },
  {
    id: "it_pinzolo",
    country: "Италия",
    city: "Пинцоло",
    region: "Южная Европа · Доломитовые Альпы",
    lat: 46.16,
    lon: 10.76,
    tz: 1,
    altitudeM: 800,
    climateNote: "Горный воздух, идеальное восстановление и итальянская тактическая школа",
    recommendedSeasons: ["summer"],
    priceIndex: 1.2,
    hotels: {
      sport_3: "Olympic Regina 3*",
      business_4: "Hotel Corona Wellness 4*",
      resort_5: "Lefay Resort & SPA Dolomiti 5*",
      elite_villa: "Alpen Suite Hotel Madonna di Campiglio 5*",
    },
    pitchComplex: "Stadio Pineta Pinzolo",
  },
  {
    id: "rs_stara_pazova",
    country: "Сербия",
    city: "Стара-Пазова",
    region: "Восточная Европа · Белградская агломерация",
    lat: 44.98,
    lon: 20.16,
    tz: 1,
    climateNote: "Национальный центр ФСС Сербии — удобный безвизовый хаб рядом с Белградом",
    recommendedSeasons: ["summer", "winter"],
    priceIndex: 0.88,
    hotels: {
      sport_3: "Srbija Sport House 3*",
      business_4: "Fudbalski Centar FSS Hotel 4*",
      resort_5: "Hyatt Regency Belgrade 5*",
      elite_villa: "St. Regis Belgrade Executive 5*",
    },
    pitchComplex: "Sportski Centar FSS Stara Pazova",
  },
  // Россия и СНГ
  {
    id: "ru_sochi",
    country: "Россия",
    city: "Сочи",
    region: "Россия · Черноморское побережье",
    lat: 43.59,
    lon: 39.72,
    tz: 3,
    domesticRail: true,
    climateNote: "Российские субтропики (+9…+14 °C зимой), база «Спутник» и олимпийские поля",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 0.92,
    hotels: {
      sport_3: "Спорткомплекс «Юность» / Мацеста 3*",
      business_4: "Radisson Blu Resort & Congress 4*",
      resort_5: "Swissôtel Resort Сочи Камелия 5*",
      elite_villa: "Rodina Grand Hotel & SPA 5*",
    },
    pitchComplex: "Поля ФТ «Сириус» и спортбаза «Спутник»",
  },
  {
    id: "ru_kislovodsk",
    country: "Россия",
    city: "Кисловодск",
    region: "Россия · Кавказские Минеральные Воды",
    lat: 43.91,
    lon: 42.72,
    tz: 3,
    altitudeM: 900,
    domesticRail: true,
    climateNote: "Среднегорье 900–1200 м (база «Юг-Спорт») для закладки выносливости",
    recommendedSeasons: ["summer", "winter"],
    priceIndex: 0.82,
    hotels: {
      sport_3: "ФГБУ «Юг-Спорт» (корпус) 3*",
      business_4: "Plaza Spa Hotel Kislovodsk 4*",
      resort_5: "MayrVeda / Источник 5*",
      elite_villa: "Резиденция «Олимпийские вершины»",
    },
    pitchComplex: "ФГБУ «Юг-Спорт» (верхнее и нижнее поля)",
  },
  {
    id: "ru_novogorsk",
    country: "Россия",
    city: "Москва",
    region: "Россия · Подмосковье (Новогорск)",
    lat: 55.89,
    lon: 37.34,
    tz: 3,
    domesticRail: true,
    climateNote: "УТЦ «Новогорск» — крытый манеж, поля с подогревом и научный центр",
    recommendedSeasons: ["summer", "winter"],
    priceIndex: 0.9,
    hotels: {
      sport_3: "УТЦ «Новогорск» (жилой блок) 3*",
      business_4: "Novogorsk Kurkino Park 4*",
      resort_5: "Four Seasons / Barvikha Luxury 5*",
      elite_villa: "Закрытый кампус УТЦ «Новогорск»",
    },
    pitchComplex: "Манеж и тренировочные поля УТЦ «Новогорск»",
  },
  {
    id: "ru_krasnodar",
    country: "Россия",
    city: "Краснодар",
    region: "Россия · Кубань",
    lat: 45.04,
    lon: 38.98,
    tz: 3,
    domesticRail: true,
    climateNote: "Мягкое южное межсезонье и передовая инфраструктура юга России",
    recommendedSeasons: ["summer", "winter"],
    priceIndex: 0.86,
    hotels: {
      sport_3: "Спорт-резиденция «Четук» 3*",
      business_4: "Crowne Plaza Krasnodar 4*",
      resort_5: "Marriott Krasnodar 5*",
      elite_villa: "Закрытая тренировочная база",
    },
    pitchComplex: "Южный тренировочный центр (12 полей)",
  },
  {
    id: "am_yerevan",
    country: "Армения",
    city: "Ереван",
    region: "Кавказ · Армения",
    lat: 40.18,
    lon: 44.51,
    tz: 4,
    altitudeM: 1000,
    climateNote: "Среднегорье, академия ФФА в Аване и удобный перелёт",
    recommendedSeasons: ["summer"],
    priceIndex: 0.85,
    hotels: {
      sport_3: "FFA Technical Centre Academy 3*",
      business_4: "Radisson Blu Yerevan 4*",
      resort_5: "The Alexander Luxury Collection 5*",
      elite_villa: "Tsaghkadzor Mountain Residence",
    },
    pitchComplex: "Технический центр ФФА (Аван)",
  },
  {
    id: "uz_tashkent",
    country: "Узбекистан",
    city: "Ташкент",
    region: "Центральная Азия · Узбекистан",
    lat: 41.3,
    lon: 69.24,
    tz: 5,
    climateNote: "Солнечное межсезонье, поля Бунёдкора и Пахтакора",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 0.86,
    hotels: {
      sport_3: "Dustlik Sport Base 3*",
      business_4: "Lotte City Hotel Tashkent 4*",
      resort_5: "Hilton Tashkent City 5*",
      elite_villa: "InterContinental Tashkent 5*",
    },
    pitchComplex: "Стадион и поля Академии «Бунёдкор»",
  },
  // Дальние мировые локации
  {
    id: "jp_tokyo",
    country: "Япония",
    city: "Токио",
    region: "Восточная Азия · Япония",
    lat: 35.68,
    lon: 139.69,
    tz: 9,
    climateNote: "Международное турне и сборы в центре JFA, высокая дисциплина и спарринги J-League",
    recommendedSeasons: ["summer", "winter"],
    priceIndex: 1.4,
    hotels: {
      sport_3: "JFA Dream Field Dormitory 3*",
      business_4: "Prince Hotel Makuhari 4*",
      resort_5: "Palace Hotel Tokyo 5*",
      elite_villa: "Aman Tokyo Executive Wing 5*",
    },
    pitchComplex: "Prince Takamado Memorial JFA YUME Field",
  },
  {
    id: "jp_okinawa",
    country: "Япония",
    city: "Окинава",
    region: "Восточная Азия · Тихоокеанский остров",
    lat: 26.21,
    lon: 127.68,
    tz: 9,
    climateNote: "Тёплый зимний лагерь (+19 °C), где готовятся клубы J1 и сборной Японии",
    recommendedSeasons: ["winter"],
    priceIndex: 1.35,
    hotels: {
      sport_3: "Okinawa Sports Park Hotel 3*",
      business_4: "Okinawa Harborview 4*",
      resort_5: "Halekulani Okinawa 5*",
      elite_villa: "The Busena Terrace Villas 5*",
    },
    pitchComplex: "Okinawa Comprehensive Athletic Park",
  },
  {
    id: "us_orlando",
    country: "США",
    city: "Орландо",
    region: "Северная Америка · Флорида",
    lat: 28.54,
    lon: -81.38,
    tz: -5,
    climateNote: "ESPN Wide World of Sports, зимний Florida Cup и отличная медицина",
    recommendedSeasons: ["winter"],
    priceIndex: 1.44,
    hotels: {
      sport_3: "ChampionsGate Sport Lodge 3*",
      business_4: "Omni Orlando Resort 4*",
      resort_5: "Four Seasons Resort Orlando 5*",
      elite_villa: "Ritz-Carlton Orlando Grande Lakes 5*",
    },
    pitchComplex: "ESPN Wide World of Sports Complex",
  },
  {
    id: "br_rio",
    country: "Бразилия",
    city: "Рио-де-Жанейро",
    region: "Южная Америка · Бразилия",
    lat: -22.91,
    lon: -43.17,
    tz: -3,
    climateNote: "Бразильские спарринги, база Granja Comary в предгорьях под Рио",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.22,
    hotels: {
      sport_3: "Teresópolis Sport Lodge 3*",
      business_4: "Windsor Barra Hotel 4*",
      resort_5: "Fairmont Rio de Janeiro Copacabana 5*",
      elite_villa: "Belmond Copacabana Palace 5*",
    },
    pitchComplex: "Centro de Treinamento Granja Comary",
  },
  {
    id: "za_capetown",
    country: "ЮАР",
    city: "Кейптаун",
    region: "Африка · Южная Африка",
    lat: -33.92,
    lon: 18.42,
    tz: 2,
    climateNote: "Солнечное южное лето в январе–феврале (+25 °C) почти без сдвига часовых поясов!",
    recommendedSeasons: ["winter"],
    priceIndex: 1.12,
    hotels: {
      sport_3: "Newlands Sports Lodge 3*",
      business_4: "Southern Sun Waterfront 4*",
      resort_5: "One&Only Cape Town 5*",
      elite_villa: "Belmond Mount Nelson 5*",
    },
    pitchComplex: "Cape Town Sports Science Institute",
  },
  {
    id: "au_sydney",
    country: "Австралия",
    city: "Сидней",
    region: "Океания · Австралия",
    lat: -33.87,
    lon: 151.21,
    tz: 10,
    climateNote: "Дальний выездной сбор и матчи с клубами A-League",
    recommendedSeasons: ["winter", "summer"],
    priceIndex: 1.42,
    hotels: {
      sport_3: "Olympic Park Lodge 3*",
      business_4: "Pullman Sydney Olympic Park 4*",
      resort_5: "Park Hyatt Sydney 5*",
      elite_villa: "Crown Towers Sydney 5*",
    },
    pitchComplex: "Valentine Sports Park",
  },
];

const COUNTRY_GEO_FALLBACKS: Record<string, { lat: number; lon: number; tz: number; region: string; priceIndex: number; domestic?: boolean }> = {
  "россия": { lat: 55.75, lon: 37.62, tz: 3, region: "Россия", priceIndex: 0.9, domestic: true },
  "турция": { lat: 36.89, lon: 30.71, tz: 3, region: "Турция", priceIndex: 0.98 },
  "оаэ": { lat: 24.45, lon: 54.38, tz: 4, region: "Ближний Восток", priceIndex: 1.35 },
  "катар": { lat: 25.29, lon: 51.53, tz: 3, region: "Ближний Восток", priceIndex: 1.42 },
  "саудовская аравия": { lat: 24.71, lon: 46.67, tz: 3, region: "Ближний Восток", priceIndex: 1.35 },
  "испания": { lat: 36.72, lon: -4.42, tz: 1, region: "Западная Европа", priceIndex: 1.22 },
  "португалия": { lat: 38.72, lon: -9.14, tz: 0, region: "Западная Европа", priceIndex: 1.18 },
  "италия": { lat: 43.77, lon: 11.26, tz: 1, region: "Южная Европа", priceIndex: 1.22 },
  "франция": { lat: 43.71, lon: 7.26, tz: 1, region: "Западная Европа", priceIndex: 1.32 },
  "германия": { lat: 48.14, lon: 11.58, tz: 1, region: "Центральная Европа", priceIndex: 1.28 },
  "австрия": { lat: 47.26, lon: 11.4, tz: 1, region: "Центральная Европа", priceIndex: 1.25 },
  "швейцария": { lat: 47.0, lon: 9.5, tz: 1, region: "Центральная Европа", priceIndex: 1.48 },
  "англия": { lat: 51.51, lon: -0.13, tz: 0, region: "Западная Европа", priceIndex: 1.45 },
  "великобритания": { lat: 51.51, lon: -0.13, tz: 0, region: "Западная Европа", priceIndex: 1.45 },
  "кипр": { lat: 34.99, lon: 33.62, tz: 2, region: "Средиземноморье", priceIndex: 1.0 },
  "греция": { lat: 40.64, lon: 22.94, tz: 2, region: "Южная Европа", priceIndex: 1.02 },
  "сербия": { lat: 44.82, lon: 20.46, tz: 1, region: "Восточная Европа", priceIndex: 0.88 },
  "беларусь": { lat: 53.9, lon: 27.56, tz: 3, region: "СНГ", priceIndex: 0.85 },
  "белоруссия": { lat: 53.9, lon: 27.56, tz: 3, region: "СНГ", priceIndex: 0.85 },
  "казахстан": { lat: 43.24, lon: 76.95, tz: 5, region: "СНГ", priceIndex: 0.88 },
  "армения": { lat: 40.18, lon: 44.51, tz: 4, region: "Кавказ", priceIndex: 0.85 },
  "грузия": { lat: 41.72, lon: 44.78, tz: 4, region: "Кавказ", priceIndex: 0.9 },
  "азербайджан": { lat: 40.41, lon: 49.87, tz: 4, region: "Кавказ", priceIndex: 0.92 },
  "узбекистан": { lat: 41.3, lon: 69.24, tz: 5, region: "Центральная Азия", priceIndex: 0.86 },
  "египет": { lat: 27.91, lon: 34.33, tz: 2, region: "Африка", priceIndex: 0.95 },
  "марокко": { lat: 33.57, lon: -7.59, tz: 1, region: "Африка", priceIndex: 1.05 },
  "юар": { lat: -33.92, lon: 18.42, tz: 2, region: "Африка", priceIndex: 1.12 },
  "япония": { lat: 35.68, lon: 139.69, tz: 9, region: "Восточная Азия", priceIndex: 1.4 },
  "китай": { lat: 31.23, lon: 121.47, tz: 8, region: "Восточная Азия", priceIndex: 1.25 },
  "южная корея": { lat: 37.57, lon: 126.98, tz: 9, region: "Восточная Азия", priceIndex: 1.32 },
  "таиланд": { lat: 13.76, lon: 100.5, tz: 7, region: "Юго-Восточная Азия", priceIndex: 0.98 },
  "сша": { lat: 28.54, lon: -81.38, tz: -5, region: "Северная Америка", priceIndex: 1.44 },
  "мексика": { lat: 19.43, lon: -99.13, tz: -6, region: "Северная Америка", priceIndex: 1.15 },
  "бразилия": { lat: -22.91, lon: -43.17, tz: -3, region: "Южная Америка", priceIndex: 1.22 },
  "аргентина": { lat: -34.6, lon: -58.38, tz: -3, region: "Южная Америка", priceIndex: 1.16 },
  "австралия": { lat: -33.87, lon: 151.21, tz: 10, region: "Океания", priceIndex: 1.42 },
};

const REGION_MACRO_FALLBACKS: Record<string, { lat: number; lon: number; tz: number; priceIndex: number; domestic?: boolean }> = {
  "россия и снг": { lat: 55.75, lon: 37.62, tz: 3, priceIndex: 0.9, domestic: true },
  "европа": { lat: 46.5, lon: 11.3, tz: 1, priceIndex: 1.22 },
  "ближний восток": { lat: 25.2, lon: 54.0, tz: 4, priceIndex: 1.32 },
  "азия": { lat: 34.0, lon: 118.0, tz: 8, priceIndex: 1.22 },
  "северная америка": { lat: 33.7, lon: -84.4, tz: -5, priceIndex: 1.38 },
  "южная америка": { lat: -23.5, lon: -46.6, tz: -3, priceIndex: 1.18 },
  "африка": { lat: -1.3, lon: 28.0, tz: 2, priceIndex: 1.08 },
  "океания": { lat: -33.87, lon: 151.21, tz: 10, priceIndex: 1.4 },
};

const HOME_CITY_COORDS: Record<string, { lat: number; lon: number; tz: number }> = {
  "москва": { lat: 55.75, lon: 37.62, tz: 3 },
  "химки": { lat: 55.9, lon: 37.43, tz: 3 },
  "санкт-петербург": { lat: 59.93, lon: 30.34, tz: 3 },
  "краснодар": { lat: 45.04, lon: 38.98, tz: 3 },
  "ростов-на-дону": { lat: 47.23, lon: 39.7, tz: 3 },
  "сочи": { lat: 43.59, lon: 39.72, tz: 3 },
  "казань": { lat: 55.8, lon: 49.12, tz: 3 },
  "самара": { lat: 53.2, lon: 50.15, tz: 4 },
  "тольятти": { lat: 53.51, lon: 49.42, tz: 4 },
  "нижний новгород": { lat: 56.33, lon: 44.0, tz: 3 },
  "калининград": { lat: 54.71, lon: 20.51, tz: 2 },
  "грозный": { lat: 43.32, lon: 45.69, tz: 3 },
  "махачкала": { lat: 42.98, lon: 47.5, tz: 3 },
  "оренбург": { lat: 51.77, lon: 55.1, tz: 5 },
  "воронеж": { lat: 51.67, lon: 39.18, tz: 3 },
  "екатеринбург": { lat: 56.84, lon: 60.6, tz: 5 },
  "тула": { lat: 54.19, lon: 37.61, tz: 3 },
  "волгоград": { lat: 48.7, lon: 44.51, tz: 3 },
  "ярославль": { lat: 57.63, lon: 39.87, tz: 3 },
  "красноярск": { lat: 56.01, lon: 92.87, tz: 7 },
  "хабаровск": { lat: 48.48, lon: 135.07, tz: 10 },
  "новосибирск": { lat: 55.03, lon: 82.92, tz: 7 },
  "уфа": { lat: 54.73, lon: 55.97, tz: 5 },
  "челябинск": { lat: 55.16, lon: 61.4, tz: 5 },
  "пермь": { lat: 58.01, lon: 56.25, tz: 5 },
};

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.asin(Math.min(1, Math.sqrt(a))));
}

function daysDiff(aIso: string, bIso: string): number {
  const a = Date.parse(`${aIso}T00:00:00Z`);
  const b = Date.parse(`${bIso}T00:00:00Z`);
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 0;
  return Math.round((b - a) / 86400000);
}

export function resolveHomeGeo(teamObj: any): { city: string; lat: number; lon: number; tz: number } {
  const rawCity = String(teamObj?.city || "Москва").replace(/^г\.\s*/i, "").trim() || "Москва";
  const key = rawCity.toLowerCase();
  const known = HOME_CITY_COORDS[key] || Object.entries(HOME_CITY_COORDS).find(([k]) => key.includes(k))?.[1];
  if (known) return { city: rawCity, ...known };
  if (Number.isFinite(Number(teamObj?.lat)) && Number.isFinite(Number(teamObj?.lon))) {
    const lon = Number(teamObj.lon);
    const tz = lon < 26 ? 2 : lon < 45 ? 3 : lon < 53 ? 4 : lon < 68 ? 5 : lon < 82 ? 6 : lon < 98 ? 7 : 9;
    return { city: rawCity, lat: Number(teamObj.lat), lon, tz };
  }
  return { city: rawCity, lat: 55.75, lon: 37.62, tz: 3 };
}

export function resolveWorldLocation(input: {
  presetId?: string;
  country?: string;
  city?: string;
  regionHint?: string;
}): {
  preset: CampDestinationPreset | null;
  country: string;
  city: string;
  region: string;
  lat: number;
  lon: number;
  tz: number;
  priceIndex: number;
  domestic: boolean;
  domesticRail: boolean;
  isCustomPlace: boolean;
} {
  const pid = String(input.presetId || "").trim();
  if (pid) {
    const found = CAMP_DESTINATIONS.find((d) => d.id === pid);
    if (found) {
      return {
        preset: found,
        country: found.country,
        city: found.city,
        region: found.region,
        lat: found.lat,
        lon: found.lon,
        tz: found.tz,
        priceIndex: found.priceIndex,
        domestic: found.country.toLowerCase() === "россия",
        domesticRail: !!found.domesticRail,
        isCustomPlace: false,
      };
    }
  }
  const cityRaw = String(input.city || "").trim();
  const countryRaw = String(input.country || "").trim();
  const byCity = cityRaw
    ? CAMP_DESTINATIONS.find(
        (d) =>
          d.city.toLowerCase() === cityRaw.toLowerCase() &&
          (!countryRaw || d.country.toLowerCase() === countryRaw.toLowerCase())
      )
    : undefined;
  if (byCity) {
    return {
      preset: byCity,
      country: byCity.country,
      city: byCity.city,
      region: byCity.region,
      lat: byCity.lat,
      lon: byCity.lon,
      tz: byCity.tz,
      priceIndex: byCity.priceIndex,
      domestic: byCity.country.toLowerCase() === "россия",
      domesticRail: !!byCity.domesticRail,
      isCustomPlace: false,
    };
  }
  const cLower = countryRaw.toLowerCase();
  const cKnown =
    COUNTRY_GEO_FALLBACKS[cLower] ||
    Object.entries(COUNTRY_GEO_FALLBACKS).find(([k]) => cLower.includes(k))?.[1];
  const rLower = String(input.regionHint || "").toLowerCase();
  const rKnown =
    REGION_MACRO_FALLBACKS[rLower] ||
    Object.entries(REGION_MACRO_FALLBACKS).find(([k]) => rLower.includes(k))?.[1];
  const homeMatch = cityRaw ? HOME_CITY_COORDS[cityRaw.toLowerCase()] : undefined;

  const base = homeMatch
    ? { lat: homeMatch.lat, lon: homeMatch.lon, tz: homeMatch.tz, region: "Россия", priceIndex: 0.9, domestic: true }
    : cKnown ||
      (rKnown
        ? { ...rKnown, region: input.regionHint || "Зарубежье" }
        : { lat: 41.0, lon: 29.0, tz: 3, region: input.regionHint || "Международное направление", priceIndex: 1.15, domestic: false });

  // Deterministic gentle coordinate spread for custom cities in the same country so distances feel real
  let lat = base.lat;
  let lon = base.lon;
  if (!homeMatch && cityRaw) {
    let hash = 0;
    for (let i = 0; i < cityRaw.length; i++) hash = (hash * 31 + cityRaw.charCodeAt(i)) | 0;
    lat = Number((base.lat + ((Math.abs(hash) % 50) - 25) * 0.06).toFixed(2));
    lon = Number((base.lon + ((Math.abs(hash >> 4) % 50) - 25) * 0.08).toFixed(2));
  }
  const finalCountry = countryRaw || (homeMatch ? "Россия" : "Зарубежье");
  const domestic = !!base.domestic || finalCountry.toLowerCase() === "россия";
  return {
    preset: null,
    country: finalCountry,
    city: cityRaw || finalCountry,
    region: base.region,
    lat,
    lon,
    tz: base.tz,
    priceIndex: base.priceIndex,
    domestic,
    domesticRail: domestic && !cityRaw.toLowerCase().includes("калининград"),
    isCustomPlace: true,
  };
}

export function ensureCampsDb(db: any) {
  if (!Array.isArray(db.trainingCamps)) db.trainingCamps = [];
  if (!Array.isArray(db.tournaments)) db.tournaments = [];
  for (const trn of db.tournaments) {
    if (!trn || typeof trn !== "object") continue;
    if (!trn.invitations || typeof trn.invitations !== "object") {
      trn.invitations = {};
      for (const tid of Array.isArray(trn.teamIds) ? trn.teamIds : []) {
        trn.invitations[tid] = {
          teamId: tid,
          status: "accepted",
          invitedAt: trn.createdAt || new Date().toISOString(),
          respondedAt: trn.createdAt || new Date().toISOString(),
          autoAccepted: true,
          travelPlan: null,
        };
      }
    }
    if (!trn.status) {
      const hasFixtures = (db.fixtures || []).some((f: any) => f.comp === trn.compId);
      trn.status = hasFixtures ? "scheduled" : "inviting";
    }
    if (!trn.endDate && trn.startDate) {
      const count = Math.max(2, (trn.teamIds || []).length);
      const rounds = count % 2 === 0 ? count - 1 : count;
      const interval = Math.max(1, Number(trn.matchIntervalDays || 3));
      const d = Date.parse(`${trn.startDate}T00:00:00Z`);
      if (Number.isFinite(d)) {
        trn.endDate = new Date(d + rounds * interval * 86400000).toISOString().slice(0, 10);
      }
    }
  }
}

export function getHotelOptionsForLocation(loc: ReturnType<typeof resolveWorldLocation>) {
  const mult = loc.priceIndex || 1.0;
  const presets = loc.preset?.hotels;
  const city = loc.city;
  return [
    {
      id: "sport_3" as CampHotelTier,
      title: "3* Спортивная база / Эконом-отель",
      hotelName: presets?.sport_3 || `Sport Base ${city} 3*`,
      perPersonNight: Math.round(115 * mult),
      desc: "Базовые 2-местные номера, зал ОФП, стандартное восстановление.",
    },
    {
      id: "business_4" as CampHotelTier,
      title: "4* Бизнес-отель у спортцентра",
      hotelName: presets?.business_4 || `${city} Sports Park Hotel 4*`,
      perPersonNight: Math.round(195 * mult),
      desc: "Комфортные номера, спа-зона, отдельные конференц-залы для теории.",
    },
    {
      id: "resort_5" as CampHotelTier,
      title: "5* Курортный отель с полями",
      hotelName: presets?.resort_5 || `Grand Resort ${city} 5*`,
      perPersonNight: Math.round(360 * mult),
      desc: "Поля на территории отеля, собственный пляж/парк, криосауна и бассейн.",
    },
    {
      id: "elite_villa" as CampHotelTier,
      title: "5* Люкс / Закрытая резиденция",
      hotelName: presets?.elite_villa || `Private Team Residence ${city} 5*`,
      perPersonNight: Math.round(580 * mult),
      desc: "Полная приватность делегации, VIP-виллы, индивидуальные комнаты восстановления.",
    },
  ];
}

export function getCampTransportOptions(distKm: number, domestic: boolean, domesticRail: boolean, peopleCount: number) {
  const ppl = Math.max(1, peopleCount);
  const items: {
    id: CampTransportMode;
    title: string;
    available: boolean;
    reason?: string;
    totalCost: number;
    perPersonCost: number;
    desc: string;
  }[] = [];

  // Club bus (only short domestic / nearby < 900km)
  const busAvail = domestic && distKm <= 900;
  const busCost = distKm <= 60 ? 800 : Math.round(1800 + distKm * 6.5);
  items.push({
    id: "club_bus",
    title: "Клубный автобус (туда-обратно)",
    available: busAvail,
    reason: busAvail ? undefined : "Доступен для внутренних маршрутов до 900 км",
    totalCost: busCost,
    perPersonCost: Math.round(busCost / ppl),
    desc: "Собственный комфортабельный лайнер клуба без затрат на авиабилеты.",
  });

  // Train
  const railAvail = domestic && domesticRail && distKm <= 2400 && distKm > 80;
  const coupePer = Math.round(160 + distKm * 0.14);
  const svPer = Math.round(310 + distKm * 0.26);
  items.push({
    id: "train_coupe",
    title: "Ж/д купе РЖД (туда-обратно)",
    available: railAvail,
    reason: railAvail ? undefined : "Доступно по ж/д маршрутам России до 2400 км",
    totalCost: coupePer * ppl,
    perPersonCost: coupePer,
    desc: "Выкуп целых купейных вагонов для команды и багажа.",
  });
  items.push({
    id: "train_sv",
    title: "Фирменный поезд СВ / Сапсан",
    available: railAvail,
    reason: railAvail ? undefined : "Доступно по ж/д маршрутам России до 2400 км",
    totalCost: svPer * ppl,
    perPersonCost: svPer,
    desc: "Повышенный комфорт, тишина в дороге и минимум усталости.",
  });

  // Regular flights (always available anywhere on Earth!)
  const baseAirRoundTrip =
    distKm < 1200
      ? 390 + Math.round(distKm * 0.12)
      : distKm < 3800
        ? 540 + Math.round(distKm * 0.11)
        : distKm < 7500
          ? 980 + Math.round(distKm * 0.1)
          : 1550 + Math.round(distKm * 0.095);

  items.push({
    id: "flight_regular",
    title: "Регулярный авиарейс (эконом + багаж)",
    available: true,
    totalCost: baseAirRoundTrip * ppl,
    perPersonCost: baseAirRoundTrip,
    desc: `Перелёт туда-обратно (~${distKm.toLocaleString("ru-RU")} км) с оплатой спортивного инвентаря.`,
  });

  const bizAirRoundTrip = Math.round(baseAirRoundTrip * 2.15);
  items.push({
    id: "flight_business",
    title: "Авиарейс комфорт / бизнес-блок",
    available: true,
    totalCost: bizAirRoundTrip * ppl,
    perPersonCost: bizAirRoundTrip,
    desc: "Раскладные кресла для основы, приоритетная посадка и питание на борту.",
  });

  // Charter flight (flat aircraft round-trip cost by distance!)
  const charterCost =
    distKm < 1500
      ? Math.round(34000 + distKm * 18)
      : distKm < 4000
        ? Math.round(48000 + distKm * 17)
        : distKm < 8000
          ? Math.round(85000 + distKm * 16)
          : Math.round(135000 + distKm * 14);
  items.push({
    id: "flight_charter",
    title: "Отдельный клубный чартер (туда-обратно)",
    available: true,
    totalCost: charterCost,
    perPersonCost: Math.round(charterCost / ppl),
    desc: "Вылет строго по расписанию штаба, ноль пересадок и максимум свежести.",
  });

  return items;
}

export function quoteTrainingCamp(
  ctx: CampsTournamentsContext,
  tid: string,
  rawBody: any
) {
  const t = ctx.team(tid);
  if (!t) throw new Error("Клуб не найден");
  const home = resolveHomeGeo(t);
  const loc = resolveWorldLocation({
    presetId: rawBody?.presetId,
    country: rawBody?.country,
    city: rawBody?.city,
    regionHint: rawBody?.regionHint,
  });
  if (!loc.preset && !String(rawBody?.city || "").trim() && !String(rawBody?.country || "").trim()) {
    throw new Error("Выберите место сборов из каталога или укажите страну и город");
  }

  const startDate = String(rawBody?.startDate || "").trim();
  const endDate = String(rawBody?.endDate || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(startDate) || !/^\d{4}-\d{2}-\d{2}$/.test(endDate)) {
    throw new Error("Укажите корректные даты начала и окончания сборов");
  }
  const nights = daysDiff(startDate, endDate);
  if (nights < 3 || nights > 35) {
    throw new Error("Длительность одного сбора должна быть от 3 до 35 ночей");
  }

  const roster = ctx.rosterOf(tid);
  const rosterSet = new Set(roster.map((p: any) => p.id));
  let playerIds = Array.isArray(rawBody?.playerIds)
    ? [...new Set(rawBody.playerIds.map((x: any) => String(x)).filter((id: string) => rosterSet.has(id)))]
    : roster.map((p: any) => p.id);
  if (roster.length > 0 && !playerIds.length) {
    throw new Error("Выберите хотя бы одного игрока, который отправится на сборы");
  }

  const actualStaff = ctx.getStaffForTeam(tid).length;
  const minStaff = Math.max(6, actualStaff + 1);
  const staffCount = Math.min(20, Math.max(minStaff, Number(rawBody?.staffCount || minStaff)));
  const totalPeople = (roster.length > 0 ? playerIds.length : 18) + staffCount;

  const distKm = Math.max(25, haversineKm(home.lat, home.lon, loc.lat, loc.lon));
  const timezoneShiftH = Math.abs((loc.tz || 3) - (home.tz || 3));

  const transportOpts = getCampTransportOptions(distKm, loc.domestic, loc.domesticRail, totalPeople);
  let transportMode = String(rawBody?.transport || "flight_regular") as CampTransportMode;
  let selectedTransport = transportOpts.find((x) => x.id === transportMode && x.available);
  if (!selectedTransport) {
    selectedTransport = transportOpts.find((x) => x.id === "flight_regular")!;
    transportMode = selectedTransport.id;
  }

  const hotelOpts = getHotelOptionsForLocation(loc);
  const hotelTier = (hotelOpts.some((h) => h.id === rawBody?.hotelTier) ? rawBody.hotelTier : "business_4") as CampHotelTier;
  const hotelOpt = hotelOpts.find((h) => h.id === hotelTier)!;
  const customHotelName = ctx.cleanTxt(rawBody?.hotelName || "", 80);
  const hotelName = customHotelName || hotelOpt.hotelName;

  const pitchTier: CampPitchTier = ["standard_pitch", "pro_complex", "elite_center"].includes(rawBody?.pitchTier)
    ? rawBody.pitchTier
    : "pro_complex";
  const cateringTier: CampCateringTier = ["sport_buffet", "club_chef"].includes(rawBody?.cateringTier)
    ? rawBody.cateringTier
    : "sport_buffet";
  const medicalTier: CampMedicalTier = ["standard_med", "physio_pro", "cryo_altitude"].includes(rawBody?.medicalTier)
    ? rawBody.medicalTier
    : "physio_pro";
  const focus: CampFocusId = ["fitness", "tactics", "recovery", "acclimatization"].includes(rawBody?.focus)
    ? rawBody.focus
    : "fitness";
  const campType: CampSeasonType = rawBody?.campType === "summer" ? "summer" : "winter";

  const pitchDailyRate =
    pitchTier === "standard_pitch"
      ? Math.round(1600 * loc.priceIndex)
      : pitchTier === "pro_complex"
        ? Math.round(3200 * loc.priceIndex)
        : Math.round(5400 * loc.priceIndex);
  const cateringPerPersonDay = cateringTier === "club_chef" ? Math.round(125 * loc.priceIndex) : Math.round(65 * loc.priceIndex);
  const medicalCost =
    medicalTier === "standard_med"
      ? 3500
      : medicalTier === "physio_pro"
        ? 12000
        : 26000;
  const localTransferCost = Math.round((900 + nights * 380) * loc.priceIndex);

  const transportCost = selectedTransport.totalCost;
  const hotelCost = hotelOpt.perPersonNight * nights * totalPeople;
  const pitchCost = pitchDailyRate * nights;
  const cateringCost = cateringPerPersonDay * nights * totalPeople;
  const totalCost = transportCost + hotelCost + pitchCost + cateringCost + medicalCost + localTransferCost;

  const excludedMap = new Map<string, string>();
  if (Array.isArray(rawBody?.excludedPlayers)) {
    for (const item of rawBody.excludedPlayers) {
      if (item?.id) excludedMap.set(String(item.id), ctx.cleanTxt(item.reason || "", 80));
    }
  }
  const takenSet = new Set(playerIds);
  const excludedPlayers = roster
    .filter((p: any) => !takenSet.has(p.id))
    .map((p: any) => ({
      id: p.id,
      reason: excludedMap.get(p.id) || (ctx.isAvail(p, startDate, null, tid) ? "Оставлен на базе / в резерве" : ctx.unavailText(p, startDate, null, tid) || "Реабилитация на базе"),
    }));

  return {
    campType,
    country: loc.country,
    city: loc.city,
    region: loc.region,
    isCustomPlace: loc.isCustomPlace,
    lat: loc.lat,
    lon: loc.lon,
    tz: loc.tz,
    originCity: home.city,
    distKm,
    timezoneShiftH,
    startDate,
    endDate,
    nights,
    transport: transportMode,
    transportOptions: transportOpts,
    hotelTier,
    hotelName,
    hotelOptions: hotelOpts,
    pitchTier,
    cateringTier,
    medicalTier,
    focus,
    playerIds,
    excludedPlayers,
    staffCount,
    totalPeople,
    breakdown: {
      transportCost,
      hotelCost,
      pitchCost,
      cateringCost,
      medicalCost,
      localTransferCost,
    },
    totalCost,
    perPlayerAvg: Math.round(totalCost / Math.max(1, playerIds.length)),
  };
}

export function quoteTournamentTravel(
  ctx: CampsTournamentsContext,
  trn: any,
  tid: string,
  rawBody: any
) {
  const db = ctx.getDb();
  ensureCampsDb(db);
  const t = ctx.team(tid);
  if (!t) throw new Error("Клуб не найден");
  const home = resolveHomeGeo(t);
  const loc = resolveWorldLocation({
    country: trn.country,
    city: trn.city,
  });

  const startDate = String(trn.startDate || "").trim();
  const endDate = String(trn.endDate || startDate).trim();
  const nights = Math.max(2, daysDiff(startDate, endDate) + 1);
  const distKm = Math.max(25, haversineKm(home.lat, home.lon, loc.lat, loc.lon));

  const roster = ctx.rosterOf(tid);
  const rosterSet = new Set(roster.map((p: any) => p.id));
  let squadPlayerIds = Array.isArray(rawBody?.squadPlayerIds)
    ? [...new Set(rawBody.squadPlayerIds.map((x: any) => String(x)).filter((id: string) => rosterSet.has(id)))]
    : roster.filter((p: any) => ctx.isAvail(p, startDate, null, tid)).slice(0, 25).map((p: any) => p.id);
  if (!squadPlayerIds.length) {
    squadPlayerIds = roster.slice(0, Math.min(20, roster.length)).map((p: any) => p.id);
  }
  const actualStaff = ctx.getStaffForTeam(tid).length;
  const staffCount = Math.min(18, Math.max(Math.max(6, actualStaff + 1), Number(rawBody?.staffCount || actualStaff + 3)));
  const totalPeople = (roster.length > 0 ? squadPlayerIds.length : 18) + staffCount;

  // Check if club already has an overlapping camp near the tournament city (<= 85 km)
  const overlappingCamp = (db.trainingCamps as TrainingCampRecord[]).find((c) => {
    if (!c || c.teamId !== tid || c.status === "cancelled") return false;
    const overlap = c.startDate <= endDate && c.endDate >= startDate;
    if (!overlap) return false;
    const d = haversineKm(c.lat, c.lon, loc.lat, loc.lon);
    return d <= 85 || c.city.toLowerCase() === loc.city.toLowerCase();
  });

  const transportOpts = getCampTransportOptions(distKm, loc.domestic, loc.domesticRail, totalPeople);
  const campTransferOption = overlappingCamp
    ? {
        id: "from_camp" as TournamentTravelMode,
        title: `Выезд с текущих сборов (${overlappingCamp.city})`,
        available: true,
        totalCost: Math.round(2400 + nights * 450),
        perPersonCost: Math.round((2400 + nights * 450) / Math.max(1, totalPeople)),
        desc: `Клуб уже базируется на сборах в г. ${overlappingCamp.city} (${overlappingCamp.startDate} — ${overlappingCamp.endDate}): оплачивается только местный турнирный трансфер и взнос.`,
      }
    : null;

  let mode = String(rawBody?.mode || (campTransferOption ? "from_camp" : "flight_regular")) as TournamentTravelMode;
  let transportCost = 0;
  let hotelTier: CampHotelTier | "camp_hotel" = "business_4";
  let hotelName = "";
  let hotelCost = 0;
  let localLogisticsCost = Math.round((1400 + nights * 450) * loc.priceIndex);
  let linkedCampId: string | null = null;

  const hotelOpts = getHotelOptionsForLocation(loc);

  if (mode === "from_camp" && campTransferOption && overlappingCamp) {
    transportCost = campTransferOption.totalCost;
    hotelTier = "camp_hotel";
    hotelName = `${overlappingCamp.hotelName} (база сборов)`;
    hotelCost = 0;
    localLogisticsCost = Math.round(1800 + nights * 350);
    linkedCampId = overlappingCamp.id;
  } else {
    let selectedTr = transportOpts.find((x) => x.id === mode && x.available);
    if (!selectedTr) {
      selectedTr = transportOpts.find((x) => x.id === "flight_regular")!;
      mode = selectedTr.id;
    }
    transportCost = selectedTr.totalCost;
    const reqHotel = String(rawBody?.hotelTier || "business_4") as CampHotelTier;
    const hOpt = hotelOpts.find((h) => h.id === reqHotel) || hotelOpts[1];
    hotelTier = hOpt.id;
    hotelName = ctx.cleanTxt(rawBody?.hotelName || "", 80) || hOpt.hotelName;
    hotelCost = hOpt.perPersonNight * nights * totalPeople;
  }

  const totalCost = transportCost + hotelCost + localLogisticsCost;

  return {
    mode,
    hotelTier,
    hotelName,
    squadPlayerIds,
    staffCount,
    totalPeople,
    linkedCampId,
    overlappingCamp: overlappingCamp
      ? {
          id: overlappingCamp.id,
          city: overlappingCamp.city,
          hotelName: overlappingCamp.hotelName,
          startDate: overlappingCamp.startDate,
          endDate: overlappingCamp.endDate,
          playerCount: overlappingCamp.playerIds.length,
        }
      : null,
    originCity: home.city,
    destCity: loc.city,
    destCountry: loc.country,
    distKm,
    nights,
    transportOptions: [...(campTransferOption ? [campTransferOption] : []), ...transportOpts],
    hotelOptions: hotelOpts,
    breakdown: {
      transportCost,
      hotelCost,
      localLogisticsCost,
    },
    totalCost,
  };
}

export function getPlayerCampMatchBonus(db: any, tid: string, pid: string, matchDate: string): {
  onCamp: boolean;
  energyBonus: number;
  recoveryBoost: number;
  summary: string;
} {
  ensureCampsDb(db);
  if (!tid || !pid || !matchDate) return { onCamp: false, energyBonus: 0, recoveryBoost: 0, summary: "" };
  const relevant = (db.trainingCamps as TrainingCampRecord[])
    .filter((c) => {
      if (!c || c.teamId !== tid || c.status === "cancelled") return false;
      if (!Array.isArray(c.playerIds) || !c.playerIds.includes(pid)) return false;
      // Active right now or completed within last 65 days
      if (c.startDate <= matchDate && c.endDate >= matchDate) return true;
      const sinceEnd = daysDiff(c.endDate, matchDate);
      return sinceEnd >= 0 && sinceEnd <= 65;
    })
    .sort((a, b) => b.endDate.localeCompare(a.endDate));

  if (!relevant.length) return { onCamp: false, energyBonus: 0, recoveryBoost: 0, summary: "" };
  const c = relevant[0];
  let bonus = 4;
  let rec = 0.6;
  if (c.focus === "fitness" || c.focus === "acclimatization") {
    bonus += 3;
    rec += 0.5;
  } else if (c.focus === "recovery") {
    bonus += 4;
    rec += 0.7;
  }
  if (c.medicalTier === "cryo_altitude") {
    bonus += 3;
    rec += 0.5;
  } else if (c.medicalTier === "physio_pro") {
    bonus += 1;
    rec += 0.3;
  }
  if (c.hotelTier === "resort_5" || c.hotelTier === "elite_villa") bonus += 1;

  // Decay gently after camp ends
  const sinceEnd = Math.max(0, daysDiff(c.endDate, matchDate));
  const decay = sinceEnd <= 14 ? 1 : sinceEnd <= 35 ? 0.75 : 0.45;
  const energyBonus = Math.round(bonus * decay);
  const recoveryBoost = Number((rec * decay).toFixed(2));
  return {
    onCamp: true,
    energyBonus,
    recoveryBoost,
    summary: `Прошёл сборы в г. ${c.city} (${c.startDate}–${c.endDate})`,
  };
}

export function isTournamentTravelCovered(db: any, fixture: any, tid: string): {
  isTournamentFixture: boolean;
  covered: boolean;
  summary: string;
} {
  const comp = String(fixture?.comp || "");
  if (!comp.startsWith("tournament_")) {
    return { isTournamentFixture: false, covered: false, summary: "" };
  }
  ensureCampsDb(db);
  const trn = (db.tournaments || []).find((x: any) => x.compId === comp);
  const inv = trn?.invitations?.[tid];
  if (inv && inv.status === "accepted" && inv.travelPlan) {
    return {
      isTournamentFixture: true,
      covered: true,
      summary: `Выезд на турнир «${trn.name}» в г. ${trn.city} оплачен (${inv.travelPlan.hotelName})`,
    };
  }
  // Even if auto-accepted by admin without explicit travel plan, check overlapping camp
  const fDate = String(fixture?.date || fixture?.gameDate || "");
  if (trn && fDate) {
    const loc = resolveWorldLocation({ country: trn.country, city: trn.city });
    const camp = (db.trainingCamps as TrainingCampRecord[]).find(
      (c) =>
        c &&
        c.teamId === tid &&
        c.status !== "cancelled" &&
        c.startDate <= fDate &&
        c.endDate >= fDate &&
        (c.city.toLowerCase() === loc.city.toLowerCase() || haversineKm(c.lat, c.lon, loc.lat, loc.lon) <= 85)
    );
    if (camp) {
      return {
        isTournamentFixture: true,
        covered: true,
        summary: `Команда находится на сборах в г. ${camp.city} (${camp.hotelName})`,
      };
    }
  }
  return { isTournamentFixture: true, covered: false, summary: "" };
}

function updateCampStatuses(db: any, gameDate: string) {
  ensureCampsDb(db);
  for (const c of db.trainingCamps as TrainingCampRecord[]) {
    if (!c || c.status === "cancelled") continue;
    if (gameDate && c.endDate < gameDate) c.status = "completed";
    else if (gameDate && c.startDate <= gameDate && c.endDate >= gameDate) c.status = "active";
    else c.status = "planned";
  }
}

export function generateTournamentSchedule(ctx: CampsTournamentsContext, trn: any) {
  const db = ctx.getDb();
  const acceptedIds = Object.values(trn.invitations || {})
    .filter((x: any) => x && x.status === "accepted" && ctx.team(x.teamId))
    .map((x: any) => x.teamId);
  trn.teamIds = acceptedIds;
  if (acceptedIds.length < 2) {
    throw new Error("Для формирования расписания нужно минимум 2 подтвердившие участие команды");
  }
  // Remove previous scheduled fixtures of this tournament if regenerating
  db.fixtures = (db.fixtures || []).filter((f: any) => !(f.comp === trn.compId && f.status === "scheduled"));

  const arr: (string | null)[] = ctx.shuffle([...acceptedIds], Math.random);
  if (arr.length % 2) arr.push(null);
  const n = arr.length;
  const trnRounds: [string, string][][] = [];
  for (let k = 0; k < n - 1; k++) {
    const pairs: [string, string][] = [];
    for (let i = 0; i < n / 2; i++) {
      const a = arr[i];
      const b = arr[n - 1 - i];
      if (a && b) {
        const base: [string, string] = k % 2 ? [b, a] : [a, b];
        pairs.push(Math.random() < 0.5 ? [base[1], base[0]] : base);
      }
    }
    trnRounds.push(ctx.shuffle(pairs, Math.random));
    arr.splice(1, 0, arr.pop()!);
  }

  const interval = Math.max(1, Number(trn.matchIntervalDays || 3));
  const roundsShuffled = ctx.shuffle(trnRounds, Math.random);
  let createdCount = 0;
  roundsShuffled.forEach((pairs, rIdx) => {
    const matchDate = ctx.addDays(trn.startDate, rIdx * interval);
    pairs.forEach(([home, away], slot) => {
      const fxObj = {
        id: ctx.uid(),
        season: ctx.S(),
        comp: trn.compId,
        round: rIdx + 1,
        date: matchDate,
        gameDate: matchDate,
        realDate: matchDate,
        time: ["14:00", "17:00", "19:30"][slot % 3],
        realTime: ["14:00", "17:00", "19:30"][slot % 3],
        home,
        away,
        status: "scheduled",
        hg: null,
        ag: null,
        pos: 0,
        neutralField: true,
        country: trn.country,
        city: trn.city,
        stadium: trn.stadium || `${trn.city} Арена`,
        tournamentName: trn.name,
        pauseType: trn.pauseType,
        venue: `${trn.city}, ${trn.country}`,
      };
      ctx.assignReferee(fxObj);
      db.fixtures.push(fxObj);
      createdCount++;
    });
  });
  trn.status = "scheduled";
  return createdCount;
}

function pushClubNotification(db: any, uid: () => string, teamId: string, payload: {
  type: string;
  subtype: string;
  title: string;
  message: string;
  amount?: number;
  formattedAmount?: string;
  meta?: any;
}) {
  if (!Array.isArray(db.clubNotifications)) db.clubNotifications = [];
  db.clubNotifications.unshift({
    id: uid(),
    teamId,
    type: payload.type,
    subtype: payload.subtype,
    title: payload.title,
    message: payload.message,
    amount: payload.amount ?? 0,
    formattedAmount: payload.formattedAmount || "",
    meta: payload.meta || null,
    createdAt: Date.now(),
    date: new Date().toISOString(),
    read: false,
  });
  if (db.clubNotifications.length > 500) db.clubNotifications.length = 500;
}

export function getClubCampsSummary(ctx: CampsTournamentsContext, tid: string) {
  const db = ctx.getDb();
  ensureCampsDb(db);
  const gDate = ctx.getCurrentGameDate();
  updateCampStatuses(db, gDate);
  const camps = (db.trainingCamps as TrainingCampRecord[])
    .filter((c) => c && c.teamId === tid && c.status !== "cancelled")
    .sort((a, b) => b.startDate.localeCompare(a.startDate));
  const pendingInvites = (db.tournaments || []).filter((trn: any) => {
    const inv = trn?.invitations?.[tid];
    return inv && inv.status === "pending";
  });
  const activeCamp = camps.find((c) => c.status === "active") || null;
  const plannedCount = camps.filter((c) => c.status === "planned").length;
  return {
    campsCount: camps.length,
    plannedCount,
    activeCampCity: activeCamp?.city || null,
    pendingInvitesCount: pendingInvites.length,
  };
}

export function registerCampsAndTournamentsRoutes(app: Express, ctx: CampsTournamentsContext) {
  // Club: full camps & tournament invitations hub
  app.get("/api/club/camps", ctx.needClub, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const tid = req.tid;
    const t = ctx.team(tid);
    if (!t) return ctx.fail(res, "Клуб не найден", 404);
    const gDate = ctx.getCurrentGameDate();
    updateCampStatuses(db, gDate);

    const roster = ctx.rosterOf(tid);
    const squadIds = new Set(ctx.squadOf(tid).map((p: any) => p.id));
    const camps = (db.trainingCamps as TrainingCampRecord[])
      .filter((c) => c && c.teamId === tid)
      .sort((a, b) => {
        if (a.status === "cancelled" && b.status !== "cancelled") return 1;
        if (a.status !== "cancelled" && b.status === "cancelled") return -1;
        return b.startDate.localeCompare(a.startDate);
      });

    const teamTournaments = (db.tournaments || [])
      .filter((trn: any) => trn?.invitations?.[tid] || (trn?.teamIds || []).includes(tid))
      .map((trn: any) => {
        const inv: TournamentInvitationRecord = trn.invitations?.[tid] || {
          teamId: tid,
          status: "accepted",
          invitedAt: trn.createdAt,
          respondedAt: trn.createdAt,
          travelPlan: null,
        };
        const previewQuote = quoteTournamentTravel(ctx, trn, tid, {});
        const confirmedTeams = Object.values(trn.invitations || {})
          .filter((x: any) => x?.status === "accepted")
          .map((x: any) => ({ id: x.teamId, name: ctx.tn(x.teamId), logo: ctx.teamLogo(x.teamId) }));
        const pendingTeamsCount = Object.values(trn.invitations || {}).filter((x: any) => x?.status === "pending").length;
        const declinedTeamsCount = Object.values(trn.invitations || {}).filter((x: any) => x?.status === "declined").length;
        return {
          id: trn.id,
          compId: trn.compId,
          name: trn.name,
          pauseType: trn.pauseType,
          country: trn.country,
          city: trn.city,
          stadium: trn.stadium || `${trn.city} Арена`,
          startDate: trn.startDate,
          endDate: trn.endDate || trn.startDate,
          prizePool: Number(trn.prizePool || 0),
          description: trn.description || "",
          status: trn.status || "inviting",
          invitation: inv,
          previewTravel: {
            distKm: previewQuote.distKm,
            nights: previewQuote.nights,
            minCost: Math.min(...previewQuote.transportOptions.filter((o) => o.available).map((o) => o.totalCost)) + (previewQuote.overlappingCamp ? 0 : previewQuote.hotelOptions[0].perPersonNight * previewQuote.nights * previewQuote.totalPeople),
            defaultCost: previewQuote.totalCost,
            overlappingCamp: previewQuote.overlappingCamp,
          },
          confirmedTeams,
          pendingTeamsCount,
          declinedTeamsCount,
        };
      });

    const home = resolveHomeGeo(t);
    res.json({
      team: {
        id: t.id,
        name: t.name,
        city: home.city,
        budget: Number(t.budget || 0),
        formattedBudget:
          Number(t.budget || 0) < 0
            ? "-€" + Math.abs(Math.round(Number(t.budget || 0))).toLocaleString("ru-RU")
            : "€" + Math.round(Number(t.budget || 0)).toLocaleString("ru-RU"),
      },
      gameDate: gDate,
      season: ctx.S(),
      staffCount: Math.max(6, ctx.getStaffForTeam(tid).length + 1),
      destinations: CAMP_DESTINATIONS,
      roster: roster.map((p: any) => ({
        id: p.id,
        name: p.name,
        pos: p.pos || "ЦП",
        age: p.age || null,
        number: p.number || p.num || null,
        inRegistration: squadIds.has(p.id),
        available: ctx.isAvail(p, gDate, null, tid),
        unavailText: ctx.unavailText(p, gDate, null, tid) || "",
      })),
      camps,
      tournaments: teamTournaments,
      internationalBreaks: db.internationalBreaks || [],
    });
  });

  // Club: live price quote for a camp anywhere on Earth
  app.post("/api/club/camps/quote", ctx.needClub, (req: any, res: Response) => {
    try {
      const q = quoteTrainingCamp(ctx, req.tid, req.body || {});
      res.json({ ok: 1, quote: q });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка расчёта стоимости сборов", 400);
    }
  });

  // Club: book a winter or summer training camp
  app.post("/api/club/camps/book", ctx.needClub, (req: any, res: Response) => {
    try {
      const db = ctx.getDb();
      ensureCampsDb(db);
      const tid = req.tid;
      const t = ctx.team(tid);
      if (!t) return ctx.fail(res, "Клуб не найден", 404);

      const q = quoteTrainingCamp(ctx, tid, req.body || {});
      const gDate = ctx.getCurrentGameDate();

      // Prevent overlapping non-cancelled camps for the same team (multiple sequential camps are encouraged!)
      const overlap = (db.trainingCamps as TrainingCampRecord[]).find(
        (c) =>
          c &&
          c.teamId === tid &&
          c.status !== "cancelled" &&
          c.startDate <= q.endDate &&
          c.endDate >= q.startDate
      );
      if (overlap) {
        return ctx.fail(
          res,
          `Даты пересекаются с уже забронированным сбором в г. ${overlap.city} (${overlap.startDate} — ${overlap.endDate}). Назначьте следующий сбор до или после этих дат.`,
          400
        );
      }

      const curBudget = Number(t.budget || 0);
      if (curBudget < q.totalCost) {
        return ctx.fail(
          res,
          `Недостаточно средств для оплаты сборов! Стоимость: €${q.totalCost.toLocaleString("ru-RU")}, а на балансе клуба €${Math.round(curBudget).toLocaleString("ru-RU")}. Выберите более доступный отель, транспорт или сократите делегацию.`,
          400
        );
      }

      const nowIso = new Date().toISOString();
      const prevBudget = curBudget;
      t.budget = prevBudget - q.totalCost;
      const seasonLabel = q.campType === "winter" ? "Зимние сборы" : "Летние сборы";
      const title =
        ctx.cleanTxt(req.body?.title || "", 90) || `${seasonLabel}: ${q.city} (${q.country})`;

      const camp: TrainingCampRecord = {
        id: "camp_" + ctx.uid(),
        teamId: tid,
        season: ctx.S(),
        campType: q.campType,
        title,
        country: q.country,
        city: q.city,
        region: q.region,
        isCustomPlace: q.isCustomPlace,
        lat: q.lat,
        lon: q.lon,
        tz: q.tz,
        originCity: q.originCity,
        distKm: q.distKm,
        timezoneShiftH: q.timezoneShiftH,
        startDate: q.startDate,
        endDate: q.endDate,
        nights: q.nights,
        transport: q.transport,
        hotelTier: q.hotelTier,
        hotelName: q.hotelName,
        pitchTier: q.pitchTier,
        cateringTier: q.cateringTier,
        medicalTier: q.medicalTier,
        focus: q.focus,
        playerIds: q.playerIds,
        excludedPlayers: q.excludedPlayers,
        staffCount: q.staffCount,
        totalPeople: q.totalPeople,
        breakdown: q.breakdown,
        totalCost: q.totalCost,
        paidAmount: q.totalCost,
        status: q.endDate < gDate ? "completed" : q.startDate <= gDate ? "active" : "planned",
        note: ctx.cleanTxt(req.body?.note || "", 200) || undefined,
        createdAt: nowIso,
        updatedAt: nowIso,
      };

      db.trainingCamps.push(camp);
      if (!Array.isArray(db.budgetHistory)) db.budgetHistory = [];
      db.budgetHistory.push({
        id: ctx.uid(),
        teamId: t.id,
        teamName: t.name,
        amount: -q.totalCost,
        prevBudget,
        newBudget: t.budget,
        type: "training_camp",
        typeLabel: seasonLabel,
        description: `${seasonLabel} в г. ${q.city} (${q.country}), ${q.nights} ноч. (${q.startDate}—${q.endDate}), отель «${q.hotelName}», состав ${q.playerIds.length} игр. + ${q.staffCount} шт.: -€${q.totalCost.toLocaleString("ru-RU")}`,
        date: nowIso,
      });

      pushClubNotification(db, ctx.uid, tid, {
        type: "training_camp",
        subtype: "camp_booked",
        title: `${seasonLabel} забронированы: ${q.city}`,
        message: `Клуб оформил сбор в г. ${q.city} (${q.country}) с ${q.startDate} по ${q.endDate} в отеле «${q.hotelName}». В делегации ${q.playerIds.length} игроков. Списано €${q.totalCost.toLocaleString("ru-RU")}.`,
        amount: -q.totalCost,
        formattedAmount: `-€${q.totalCost.toLocaleString("ru-RU")}`,
      });

      ctx.save();
      res.json({ ok: 1, camp, budget: t.budget });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Не удалось оформить сборы", 400);
    }
  });

  // Club: update selected players for a planned/active camp (adjusting cost delta)
  app.post("/api/club/camps/:id/squad", ctx.needClub, (req: any, res: Response) => {
    try {
      const db = ctx.getDb();
      ensureCampsDb(db);
      const tid = req.tid;
      const t = ctx.team(tid);
      const camp = (db.trainingCamps as TrainingCampRecord[]).find(
        (c) => c && c.id === req.params.id && c.teamId === tid
      );
      if (!camp) return ctx.fail(res, "Сбор не найден", 404);
      if (camp.status === "cancelled" || camp.status === "completed") {
        return ctx.fail(res, "Нельзя менять состав завершённого или отменённого сбора", 400);
      }

      const q = quoteTrainingCamp(ctx, tid, {
        ...camp,
        playerIds: req.body?.playerIds,
        excludedPlayers: req.body?.excludedPlayers,
      });
      const deltaCost = q.totalCost - Number(camp.paidAmount || camp.totalCost || 0);
      const curBudget = Number(t.budget || 0);
      if (deltaCost > 0 && curBudget < deltaCost) {
        return ctx.fail(
          res,
          `Для расширения списка игроков требуется доплата €${deltaCost.toLocaleString("ru-RU")}, на балансе €${Math.round(curBudget).toLocaleString("ru-RU")}.`,
          400
        );
      }

      // If removing players, refund 85% of per-person difference (airline/hotel change fee 15%)
      const budgetDelta = deltaCost > 0 ? -deltaCost : Math.round(Math.abs(deltaCost) * 0.85);
      const nowIso = new Date().toISOString();
      if (budgetDelta !== 0) {
        const prevBudget = curBudget;
        t.budget = prevBudget + budgetDelta;
        if (!Array.isArray(db.budgetHistory)) db.budgetHistory = [];
        db.budgetHistory.push({
          id: ctx.uid(),
          teamId: t.id,
          teamName: t.name,
          amount: budgetDelta,
          prevBudget,
          newBudget: t.budget,
          type: "training_camp",
          typeLabel: budgetDelta < 0 ? "Доплата за состав сборов" : "Возврат за изменение состава сборов",
          description: `Обновление списка игроков на сборе в г. ${camp.city} (${q.playerIds.length} игр.): ${budgetDelta < 0 ? `-€${Math.abs(budgetDelta).toLocaleString("ru-RU")}` : `+€${budgetDelta.toLocaleString("ru-RU")}`}`,
          date: nowIso,
        });
      }

      camp.playerIds = q.playerIds;
      camp.excludedPlayers = q.excludedPlayers;
      camp.totalPeople = q.totalPeople;
      camp.breakdown = q.breakdown;
      camp.totalCost = q.totalCost;
      camp.paidAmount = Math.max(0, Number(camp.paidAmount || 0) - budgetDelta);
      camp.updatedAt = nowIso;

      ctx.save();
      res.json({ ok: 1, camp, budget: t.budget, budgetDelta });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка обновления состава сборов", 400);
    }
  });

  // Club: cancel a planned camp with realistic partial/full refund
  app.post("/api/club/camps/:id/cancel", ctx.needClub, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const tid = req.tid;
    const t = ctx.team(tid);
    const camp = (db.trainingCamps as TrainingCampRecord[]).find(
      (c) => c && c.id === req.params.id && c.teamId === tid
    );
    if (!camp) return ctx.fail(res, "Сбор не найден", 404);
    if (camp.status === "cancelled") return ctx.fail(res, "Сбор уже отменён", 400);
    if (camp.status === "completed") return ctx.fail(res, "Завершённый сбор нельзя отменить", 400);

    const gDate = ctx.getCurrentGameDate();
    const daysToStart = daysDiff(gDate, camp.startDate);
    const refundPct = daysToStart >= 10 ? 1.0 : daysToStart >= 3 ? 0.75 : daysToStart >= 1 ? 0.5 : 0.25;
    const refund = Math.round(Number(camp.paidAmount || camp.totalCost || 0) * refundPct);
    const nowIso = new Date().toISOString();

    if (refund > 0) {
      const prevBudget = Number(t.budget || 0);
      t.budget = prevBudget + refund;
      if (!Array.isArray(db.budgetHistory)) db.budgetHistory = [];
      db.budgetHistory.push({
        id: ctx.uid(),
        teamId: t.id,
        teamName: t.name,
        amount: refund,
        prevBudget,
        newBudget: t.budget,
        type: "training_camp",
        typeLabel: "Отмена сборов (возврат)",
        description: `Отмена сборов в г. ${camp.city} (${Math.round(refundPct * 100)}% возврат): +€${refund.toLocaleString("ru-RU")}`,
        date: nowIso,
      });
    }

    camp.status = "cancelled";
    camp.cancelledAt = nowIso;
    camp.refundedAmount = refund;
    camp.updatedAt = nowIso;
    ctx.save();
    res.json({ ok: 1, camp, refund, refundPct: Math.round(refundPct * 100), budget: t.budget });
  });

  // Club: quote travel cost to an invited tournament
  app.post("/api/club/tournaments/:id/quote-travel", ctx.needClub, (req: any, res: Response) => {
    try {
      const db = ctx.getDb();
      ensureCampsDb(db);
      const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
      if (!trn) return ctx.fail(res, "Турнир не найден", 404);
      const quote = quoteTournamentTravel(ctx, trn, req.tid, req.body || {});
      res.json({ ok: 1, quote });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка расчёта выезда на турнир", 400);
    }
  });

  // Club: accept tournament invitation & pay for travel
  app.post("/api/club/tournaments/:id/accept", ctx.needClub, (req: any, res: Response) => {
    try {
      const db = ctx.getDb();
      ensureCampsDb(db);
      const tid = req.tid;
      const t = ctx.team(tid);
      const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
      if (!trn) return ctx.fail(res, "Турнир не найден", 404);

      const inv: TournamentInvitationRecord | undefined = trn.invitations?.[tid];
      if (!inv) {
        return ctx.fail(res, "Ваш клуб не приглашён на этот турнир", 403);
      }

      const q = quoteTournamentTravel(ctx, trn, tid, req.body || {});
      const prevPaid = Number(inv.travelPlan?.paidAmount || 0);
      const deltaCost = q.totalCost - prevPaid;
      const curBudget = Number(t.budget || 0);
      if (deltaCost > 0 && curBudget < deltaCost) {
        return ctx.fail(
          res,
          `Недостаточно средств на выезд на турнир! Требуется €${deltaCost.toLocaleString("ru-RU")}, а на балансе клуба €${Math.round(curBudget).toLocaleString("ru-RU")}. Выберите более экономичный перелёт или отель.`,
          400
        );
      }

      const nowIso = new Date().toISOString();
      if (deltaCost !== 0) {
        const prevBudget = curBudget;
        t.budget = prevBudget - deltaCost;
        if (!Array.isArray(db.budgetHistory)) db.budgetHistory = [];
        db.budgetHistory.push({
          id: ctx.uid(),
          teamId: t.id,
          teamName: t.name,
          amount: -deltaCost,
          prevBudget,
          newBudget: t.budget,
          type: "tournament_travel",
          typeLabel: deltaCost > 0 ? "Выезд на турнир" : "Корректировка выезда на турнир",
          description:
            deltaCost > 0
              ? `Подтверждение участия и оплата выезда на турнир «${trn.name}» в г. ${trn.city} (${trn.country}), ${q.hotelName}: -€${deltaCost.toLocaleString("ru-RU")}`
              : `Корректировка стоимости выезда на турнир «${trn.name}»: +€${Math.abs(deltaCost).toLocaleString("ru-RU")}`,
          date: nowIso,
        });
      }

      inv.status = "accepted";
      inv.respondedAt = nowIso;
      inv.declineReason = undefined;
      inv.travelPlan = {
        mode: q.mode,
        hotelTier: q.hotelTier,
        hotelName: q.hotelName,
        squadPlayerIds: q.squadPlayerIds,
        staffCount: q.staffCount,
        linkedCampId: q.linkedCampId,
        originCity: q.originCity,
        destCity: q.destCity,
        destCountry: q.destCountry,
        distKm: q.distKm,
        nights: q.nights,
        breakdown: q.breakdown,
        totalCost: q.totalCost,
        paidAmount: q.totalCost,
        bookedAt: inv.travelPlan?.bookedAt || nowIso,
      };
      trn.teamIds = Object.values(trn.invitations)
        .filter((x: any) => x?.status === "accepted")
        .map((x: any) => x.teamId);

      pushClubNotification(db, ctx.uid, tid, {
        type: "tournament_invite",
        subtype: "tournament_accepted",
        title: `Участие в турнире «${trn.name}» подтверждено`,
        message: `Клуб принял приглашение на турнир в г. ${trn.city} (${trn.startDate}—${trn.endDate}). Оформлен выезд (${q.hotelName}), списано €${deltaCost.toLocaleString("ru-RU")}.`,
        amount: -deltaCost,
        formattedAmount: deltaCost > 0 ? `-€${deltaCost.toLocaleString("ru-RU")}` : "€0",
      });

      ctx.save();
      res.json({ ok: 1, tournament: trn, invitation: inv, budget: t.budget });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка подтверждения участия в турнире", 400);
    }
  });

  // Club: decline tournament invitation
  app.post("/api/club/tournaments/:id/decline", ctx.needClub, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const tid = req.tid;
    const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
    if (!trn) return ctx.fail(res, "Турнир не найден", 404);
    const inv: TournamentInvitationRecord | undefined = trn.invitations?.[tid];
    if (!inv) return ctx.fail(res, "Приглашение не найдено", 404);
    if (trn.status === "scheduled" && (db.fixtures || []).some((f: any) => f.comp === trn.compId && (f.home === tid || f.away === tid))) {
      return ctx.fail(res, "Расписание турнира уже сформировано с вашим участием — обратитесь к администратору", 400);
    }

    const nowIso = new Date().toISOString();
    inv.status = "declined";
    inv.respondedAt = nowIso;
    inv.declineReason = ctx.cleanTxt(req.body?.reason || "Иной план подготовки", 140);
    trn.teamIds = Object.values(trn.invitations)
      .filter((x: any) => x?.status === "accepted")
      .map((x: any) => x.teamId);

    ctx.save();
    res.json({ ok: 1, invitation: inv });
  });

  // Admin: generate or regenerate schedule for accepted teams
  app.post("/api/admin/tournament/:id/generate", ctx.admin, (req: any, res: Response) => {
    try {
      const db = ctx.getDb();
      ensureCampsDb(db);
      const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
      if (!trn) return ctx.fail(res, "Турнир не найден", 404);
      const count = generateTournamentSchedule(ctx, trn);
      ctx.save();
      res.json({ ok: 1, tournament: trn, matchesCreated: count });
    } catch (err: any) {
      return ctx.fail(res, err?.message || "Ошибка генерации расписания турнира", 400);
    }
  });

  // Admin: invite more clubs to an existing tournament
  app.post("/api/admin/tournament/:id/invite", ctx.admin, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
    if (!trn) return ctx.fail(res, "Турнир не найден", 404);
    const ids = Array.isArray(req.body?.teamIds) ? req.body.teamIds.filter((id: string) => ctx.team(id)) : [];
    const autoAcceptUnowned = req.body?.autoAcceptUnowned !== false;
    const nowIso = new Date().toISOString();
    let added = 0;
    for (const tid of ids) {
      if (trn.invitations[tid]) continue;
      const owned = ctx.isClubOwned(tid);
      const auto = autoAcceptUnowned && !owned;
      trn.invitations[tid] = {
        teamId: tid,
        status: auto ? "accepted" : "pending",
        invitedAt: nowIso,
        respondedAt: auto ? nowIso : null,
        autoAccepted: auto,
        travelPlan: null,
      };
      if (!auto) {
        pushClubNotification(db, ctx.uid, tid, {
          type: "tournament_invite",
          subtype: "invited",
          title: `Приглашение на ${trn.pauseType === "winter" ? "зимний" : "летний"} турнир «${trn.name}»`,
          message: `Администрация пригласила клуб на турнир в г. ${trn.city} (${trn.country}), ${trn.startDate}—${trn.endDate}. Вы можете принять участие (с оплатой дороги) или отказаться в разделе «Сборы и турниры».`,
        });
      }
      added++;
    }
    trn.teamIds = Object.values(trn.invitations)
      .filter((x: any) => x?.status === "accepted")
      .map((x: any) => x.teamId);
    ctx.save();
    res.json({ ok: 1, added, tournament: trn });
  });

  // Admin: override a club's invitation status (or remove from tournament)
  app.post("/api/admin/tournament/:id/member-status", ctx.admin, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const trn = (db.tournaments || []).find((x: any) => x.id === req.params.id);
    if (!trn) return ctx.fail(res, "Турнир не найден", 404);
    const tid = String(req.body?.teamId || "");
    const status = String(req.body?.status || "");
    if (!ctx.team(tid)) return ctx.fail(res, "Клуб не найден", 404);
    if (status === "remove") {
      delete trn.invitations[tid];
    } else if (["pending", "accepted", "declined"].includes(status)) {
      const prev = trn.invitations[tid] || { teamId: tid, invitedAt: new Date().toISOString(), travelPlan: null };
      trn.invitations[tid] = {
        ...prev,
        status: status as TournamentInviteStatus,
        respondedAt: status === "pending" ? null : new Date().toISOString(),
      };
    } else {
      return ctx.fail(res, "Некорректный статус", 400);
    }
    trn.teamIds = Object.values(trn.invitations)
      .filter((x: any) => x?.status === "accepted")
      .map((x: any) => x.teamId);
    ctx.save();
    res.json({ ok: 1, tournament: trn });
  });

  // Admin: overview of all clubs' camps
  app.get("/api/admin/camps", ctx.admin, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    updateCampStatuses(db, ctx.getCurrentGameDate());
    const camps = (db.trainingCamps as TrainingCampRecord[])
      .slice()
      .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
      .map((c) => ({
        ...c,
        teamName: ctx.tn(c.teamId),
        teamLogo: ctx.teamLogo(c.teamId),
      }));
    res.json({ camps });
  });

  app.delete("/api/admin/camps/:id", ctx.admin, (req: any, res: Response) => {
    const db = ctx.getDb();
    ensureCampsDb(db);
    const idx = (db.trainingCamps as TrainingCampRecord[]).findIndex((c) => c && c.id === req.params.id);
    if (idx < 0) return ctx.fail(res, "Сбор не найден", 404);
    const camp = db.trainingCamps[idx];
    if (camp.status !== "cancelled" && camp.status !== "completed" && Number(camp.paidAmount || 0) > 0) {
      const t = ctx.team(camp.teamId);
      if (t) {
        t.budget = Number(t.budget || 0) + Number(camp.paidAmount || 0);
      }
    }
    db.trainingCamps.splice(idx, 1);
    ctx.save();
    res.json({ ok: 1 });
  });
}
