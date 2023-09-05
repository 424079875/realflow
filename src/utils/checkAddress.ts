const checkAddress = (address: string) => {
  const reg = /^0x[\dA-Za-z]{40}$/;
  return reg.test(address);
};

export default checkAddress;
