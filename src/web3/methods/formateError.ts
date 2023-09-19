import {Message} from "@/utils/toast";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const errorMessage = (err: any) => {
  console.log(err.message);
  // const metamaskError = err?.message?.split(".")[0] || "Unknown error";
  // const contractError =  err?.message?.split(".").length > 1 ? err?.message?.split(".")[0] : err?.message?.split(":")[2]?.replace("Contract Call", "")?.replace(/\n/g, '') ||   "Unknown error"
  // console.log(err?.message?.split(":")[2].replace("Contract Call", "").replace(/\n/g, ''));
  // console.log("contractError",contractError);
  // console.log("111231",err?.message?.split("."));
  const msg = extractErrorMessage(err.message);
  const message = err?.message ? msg : err;
  Message.error(message);
};

function extractErrorMessage(errorString: string) {
  const regex = /The contract function "(.*?)" reverted with the following reason:\n(.*?)(?:\n|$)/;
  const match = errorString.match(regex);

  if (match && match[2]) {
    return match[2];
  } else {
    return errorString.split(".")[0] || "Unknown error";
  }
}

export default errorMessage;
