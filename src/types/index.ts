export interface ServiceItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface ListingItem {
  id: string;
  image: string;
  type: string;
  title: string;
  price: string;
  location: string;
  area: string;
  features: string[];
}

export interface Credential {
  icon: string;
  label: string;
  value: string;
}

export interface ContactInfo {
  phone: string;
  email: string;
  address: string;
  hours: {
    weekday: string;
    saturday: string;
    sunday: string;
  };
  businessNumber: string;
  license: string;
}
