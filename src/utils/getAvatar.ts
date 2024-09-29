import {chainInfo} from "./constants/global";

export const getAddressAvatar = (address: string) => {
  return address == chainInfo.weth
    ? chainInfo.icon
    : `https://cdn.stamp.fyi/avatar/${address}?s=160`;
};

export const getAddressSpceAvatar = (address: string) => {
  return `https://cdn.stamp.fyi/space-sx/${address}?s=160`;
};
