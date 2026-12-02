export interface IReceivedMessage {
  // device of the sendee (must always be set)
  sendee: {
    id: string;
    name: string;
    socketId: string;
  };
  text: string;
  id: string;
}
