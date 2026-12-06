import { IMessagingMessageDataModelTransferPricesAverages } from './IMessagingMessageDataModelTransferPricesAverages';

export class MessagingMessageDataModelTransferPricesAverages implements IMessagingMessageDataModelTransferPricesAverages {
  constructor(
    public gameServerUri: string,
    public positions: string[],
    public minAge: number,
    public maxAge: number,
    public minStrength: number,
    public maxStrength: number,
  ) {}
}
