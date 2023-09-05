export default (input: string) => {
  const positiveNumberRegex = /^(?!0\d)(\d+(\.\d+)?|\.\d+)$/;
  return positiveNumberRegex.test(input);
};
