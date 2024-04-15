interface Filter {
    name: string,
    label: string,
    options: {
        name: string,
        label: string
    }[]
}

interface ItemData {
    [key: string]: string | undefined; // Index signature to accept string keys
}

interface SelectedFilter {
    name: string,
    selected: string
}