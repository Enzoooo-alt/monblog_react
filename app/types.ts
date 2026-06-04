export type Categorie = {
  id: string | number;
  Nom: string;
};
 
export type Billet = {
  id: string | number;
  Titre?: string;
  Contenu?: string;
  Date?: string;
  Categories?: Categorie[];
};
 
export type Commentaire = {
  id?: string | number;
  Auteur?: string;
  Contenu?: string;
  Date?: string;
};
 
export type CurrentUser = {
  id: number;
  name: string;
  email: string;
  is_admin: boolean;
};
 
export type BilletDetail = Billet & {
  Commentaires?: Commentaire[];
};
