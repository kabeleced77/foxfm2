import { IMessaging } from '../../Common/Messaging/IMessaging';
import { MessagingMessage } from '../../Common/Messaging/MessagingMessage';
import { IPlayerTransfersMessaging } from '../../Common/Messaging/IPlayerTransfersMessaging';
import { IPlayerCategory } from '../../Common/IPlayerCategory';
import { MessagingMessageTypeIndexedDbTransferPricesAverages } from '../../Common/Messaging/MessagingMessageTypeIndexedDbTransferPricesAverages';
import { MessagingMessageDataModelTransferPricesAverages } from '../../Common/DataModel/MessagingMessageDataModelTransferPricesAverages';
import { IValues } from '../../Common/Toolkit/Values';
import { IValue } from '../../Common/Toolkit/IValue';

export class PlayerTransfersMessaging implements IPlayerTransfersMessaging {
  private mcAverages: Record<string, number> = {};
  /** the request the cached averages belong to: a new search needs new averages */
  private mcAveragesRequest = "";

  constructor(
    private readonly dataSource: IMessaging<Object, Object>,
    private readonly gameServerUri: string,
    private readonly positions: IValues<string>,
    private readonly minAge: IValue<number>,
    private readonly maxAge: IValue<number>,
    private readonly minStrength: IValue<number>,
    private readonly maxStrength: IValue<number>,
  ) {}

  public async averages(): Promise<Record<string, number>> {
    const request = this.request();
    if (request !== this.mcAveragesRequest) {
      this.mcAverages = await this.marketValues();
      this.mcAveragesRequest = request;
    }
    return this.mcAverages;
  }

  public async average(category: IPlayerCategory): Promise<number> {
    return (await this.averages())[JSON.stringify(category)] ?? 0;
  }

  private request(): string {
    return JSON.stringify([
      this.gameServerUri,
      this.positions.values(),
      this.minAge.value(),
      this.maxAge.value(),
      this.minStrength.value(),
      this.maxStrength.value(),
    ]);
  }

  private marketValues(): Promise<Record<string, number>> {
    return <Promise<Record<string, number>>>(
      this.dataSource.send(
        new MessagingMessage(
          new MessagingMessageTypeIndexedDbTransferPricesAverages(),
          new MessagingMessageDataModelTransferPricesAverages(
            this.gameServerUri,
            this.positions.values(),
            this.minAge.value(),
            this.maxAge.value(),
            this.minStrength.value(),
            this.maxStrength.value(),
          ),
        ),
      )
    );
  }
}
