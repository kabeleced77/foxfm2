import { IMessagingMessageDataModelTransferPricesAverage } from "./IMessagingMessageDataModelTransferPricesAverage";

export class MessagingMessageDataModelTransferPricesAverage implements IMessagingMessageDataModelTransferPricesAverage {
  constructor(
    public gameServerUri: string,
    public position: string,
    public age: number,
    public strength: number,
  ) { }
}
