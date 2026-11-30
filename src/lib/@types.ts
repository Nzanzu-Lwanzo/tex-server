export interface IReceivedMessage {
  // device of the sendee (might not exist if roomID exists)
  sendee?: {
    id: string;
    name: string;
  };
  roomID?: string; // id of the room (might not exists, so we use sendee)
  text: string;
}
