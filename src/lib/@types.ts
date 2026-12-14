export interface IReceivedMessage {
  // id of the message (generated client side for optimistic update purpose)
  id: string;

  // for now, device of the sendee (must always be set)
  sendeeID: string;

  text: string;
}
