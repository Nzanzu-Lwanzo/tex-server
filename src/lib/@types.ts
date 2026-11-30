export interface IReceivedMessage {
  // device of the sendee (must always be set)
  sendee: {
    id: string;
    name: string;
    socketId: string;
  };
  roomID?: string; // id of the room (might not exists, so we use sendee)
  text: string;
}
