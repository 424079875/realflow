export interface IDaoCard {
  id: number;
  avatar: string;
  isFavorite: boolean;
  daoName: string;
  daoAbout: string;
  proposals: number;
  votes: number;
}
