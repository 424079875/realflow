import {IGraphGovernorProposal, IGraphGovernoreItem} from "../graph";
import {IProposalsMetadata} from "../metadata";

export interface IProposalsItem extends IGraphGovernoreItem {
  metadataInfo: IProposalsMetadata;
  isShowButton?: boolean;
}

export interface IProposalsDetail extends IGraphGovernorProposal {
  metadataInfo: {
    title: string;
    content: string;
    discustion: string;
  };
}

export type IStatus = "Any" | "Active" | "Pending" | "Closed";
