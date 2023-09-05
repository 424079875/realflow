export default {
  profile: {
    title: "Space profile",
    label: "Profile",
    name: "Name",
    about: "About",
    website: "Website",
    telegram: "Telegram",
    twitter: "Twitter",
    discord: "Discord",
  },
  network: {
    title: "Space network",
    label: "Network",
  },
  strategies: {
    title: "Voting strategies",
    label: "Strategies",
    desc: "Voting strategies are customizable contracts used to define how much voting power each user has when casting a vote.",
    tokenAddress: "Token address",
    decimals: "Decimals",
    symbol: "Symbol",
  },
  auths: {
    title: "Authenticators",
    label: "Auths",
    desc: "Authenticators are customizable contracts that verify user identity for proposing and voting using different methods.",
    hashTitle: "Ethereum transaction",
    hashDesc:
      "Will authenticate a user by checking if the caller address corresponds to the author or voter address.",
  },
  proposal: {
    title: "Proposal validation",
    label: "Proposal",
    desc: "Proposal validation strategies are used to determine if a user is allowed to create a proposal.",
    threshold: "Proposal threshold",
  },
  execution: {
    title: "Execution strategies",
    label: "Execution",
    desc: "Execution strategies are used to determine the status of a proposal and execute its payload if it's accepted.",
    quorum: "Quorum",
    timelockDelay: "Timelock delay",
    days: "Days",
    hours: "Hours",
    min: "Minuters",
  },
  voting: {
    title: "Voting settings",
    label: "Voting",
    delay: "Voting delay in blocks",
    minDuration: "Min. voting duration in blocks",
    maxDuration: "Max. voting duration in blocks",
  },
  controller: {
    title: "Controller",
    label: "Controller",
  },
  vaildaMsg: {
    stringError: "Must not have fewer than 1 characters.",
  },
  nextButton: "Next",
  reuqire: "Required field(s) have not been filled.",
};
