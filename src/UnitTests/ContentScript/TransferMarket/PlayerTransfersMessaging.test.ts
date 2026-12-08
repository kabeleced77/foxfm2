import { IMessaging } from "../../../Common/Messaging/IMessaging";
import { PlayerCategory } from "../../../Common/PlayerCategory";
import { PlayerTransfersMessaging } from "../../../ContentScript/TransferMarket/PlayerTransfersMessaging";
import { Values } from "../../../Common/Toolkit/Values";
import { Value } from "../../../Common/Toolkit/Value";

const gameServerUri = "www.unit.test.org";

test("Get average transfer price of exisiting player category", async () => {
  const marketValues = {} as { [key: string]: number };
  const playerCategory1 = new PlayerCategory("TW", 18, 5);
  const playerCategory1MarketValue = 1000;
  const playerCategory2 = new PlayerCategory("LM", 19, 6);
  const playerCategory2MarketValue = 2000;
  marketValues[JSON.stringify(playerCategory1)] = playerCategory1MarketValue;
  marketValues[JSON.stringify(playerCategory2)] = playerCategory2MarketValue;
  const mockMessaging: IMessaging<Object, Object> = {
    send: () => Promise.resolve(marketValues),
  };

  const sut = new PlayerTransfersMessaging(
    mockMessaging,
    gameServerUri,
    new Values([""]),
    new Value(17),
    new Value(27),
    new Value(1),
    new Value(5)
  );

  const average = await sut.average(playerCategory2);
  expect(average).toBe(playerCategory2MarketValue);
});

test("Get '0' when player category is not existing", async () => {
  const marketValues = {} as { [key: string]: number };
  const mockMessaging: IMessaging<Object, Object> = {
    send: () => Promise.resolve(marketValues),
  };

  const sut = new PlayerTransfersMessaging(
    mockMessaging,
    gameServerUri,
    new Values([""]),
    new Value(17),
    new Value(27),
    new Value(1),
    new Value(5)
  );

  const playerCategory3 = new PlayerCategory("RM", 19, 6);
  const average = await sut.average(playerCategory3);
  expect(average).toBe(0);
});

test("Averages are requested again when the search changed, not when it is the same", async () => {
  let ages = [17, 18];
  const send = jest.fn(() => Promise.resolve({}));
  const mockMessaging: IMessaging<Object, Object> = { send };
  const sut = new PlayerTransfersMessaging(
    mockMessaging,
    gameServerUri,
    new Values(["TW"]),
    { value: () => Math.min(...ages) },
    { value: () => Math.max(...ages) },
    new Value(1),
    new Value(5)
  );

  await sut.averages();
  await sut.averages();
  expect(send).toHaveBeenCalledTimes(1);

  // next search: other players, i.e. other ages
  ages = [19, 20];
  await sut.averages();
  expect(send).toHaveBeenCalledTimes(2);
});
