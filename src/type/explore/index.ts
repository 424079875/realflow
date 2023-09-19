import {IIExploreItem} from "../graph";
import {IProfile} from "../store/create";
type IExp = Omit<IIExploreItem, "metadata">;
export interface IExplore extends IExp {
  metadata: IProfile;
  isFavorite: boolean;
}
