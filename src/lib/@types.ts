export interface IReceivedMessage {
  sendee?: string; // deviceID of the sendee (might not exist if roomID exists)
  roomID?: string; // id of the room (might not exists, so we use sendee)
  text: string;
}
