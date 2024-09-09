interface LocalizedLabel {
  pl: string;
  en: string;
}

interface ContactInfo {
  email: string;
  phone: string;
  website: {
    url: string;
    label: string;
  };
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
}

interface PaymentMethod {
  type: string;
  label: LocalizedLabel;
}

interface InstrumentHandover {
  label: LocalizedLabel;
}

interface OpenHour {
  label: LocalizedLabel;
  value: {
    from: number;
    to: number;
  };
}

interface LuthierShop {
  id: string;
  name: {
    label: LocalizedLabel;
  };
  contactInfo: ContactInfo;
  description: {
    label: LocalizedLabel;
  };
  profilePictureUrl: string;
  paymentMethods: PaymentMethod[];
  selfMadeInstruments: {
    label: LocalizedLabel;
  };
  intrumentsHandover: InstrumentHandover[];
  openHours: OpenHour[];
}
