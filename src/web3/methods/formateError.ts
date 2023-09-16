import {Message} from "@/utils/toast";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const errorMessage = (err: any) => {
  //console.log(err.message);
  const metamaskError = err?.message?.split(".")[0] || "Unknown error";
  const message = err?.message ? metamaskError : err;
  Message.error(message);
};
export default errorMessage;
