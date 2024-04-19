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
  email: string;
}
