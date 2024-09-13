type Locale = 'pl' | 'en';

interface Filter {
  name: string;
  label: string;
  options: {
    name: string;
    label: string;
  }[];
}

interface ItemData {
  [key: string]: string | undefined;
}

interface SelectedFilter {
  name: string;
  selected: string;
}

interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
}

interface GuitarOffer {
  archived: boolean;
  archivedDate: number;
  createdAt: number;
  description: string;
  filters: Object[];
  images: Object[];
  location: {
    address: Object[];
    lat: number;
    lng: number;
  };
  name: string;
  owner: {
    name: string;
    number: number;
  };
  price: {
    amount: number;
    currency: string;
  };
  userId: string;
}
