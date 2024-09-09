interface Suggestion {
  user: string;
  suggestion: string;
}

interface SuggestionWithId extends Suggestion {
  id: string;
}
