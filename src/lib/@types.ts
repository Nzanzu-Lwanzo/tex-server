export interface IReceivedMessage {
  // id of the message (generated client side for optimistic update purpose)
  id: string;
  text: string;
  chatID: string;
  socketID: string;
  profileID: string;
  sendeeID: string;
}
