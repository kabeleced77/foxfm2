import { IEasyLogger } from "../../Common/Logger/EasyLogger";
import { Url } from "../../Common/Toolkit/Url";
import { XPathString } from "../../Common/Toolkit/XPathString";
import { ExtendWebElementOnDomChange } from "../../ContentScript/ExtendWebElementOnDomChange";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
const log = {
  logger: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  debug: jest.fn(),
  error: jest.fn(),
} as unknown as IEasyLogger;

test("extends as soon as the anchor exists, once per anchor element", async () => {
  document.body.innerHTML = "";
  const extend = jest.fn();
  new ExtendWebElementOnDomChange(
    { extend, targetUrl: () => new Url("page") },
    new XPathString('//*[@id="anchor"]'),
    document,
    log,
    0,
  ).extend();

  await wait(20);
  expect(extend).not.toHaveBeenCalled();

  document.body.innerHTML = '<div id="anchor"></div>';
  await wait(20);
  expect(extend).toHaveBeenCalledTimes(1);

  // other changes of the page, e.g. caused by the extension itself, do not extend again
  document.body.appendChild(document.createElement("span"));
  await wait(20);
  expect(extend).toHaveBeenCalledTimes(1);

  // the page replaces the anchor by a new one (next search)
  document.body.innerHTML = '<div id="anchor"></div>';
  await wait(20);
  expect(extend).toHaveBeenCalledTimes(2);
});

test("extends right away if the anchor exists already", () => {
  document.body.innerHTML = '<div id="anchor"></div>';
  const extend = jest.fn();
  new ExtendWebElementOnDomChange(
    { extend, targetUrl: () => new Url("page") },
    new XPathString('//*[@id="anchor"]'),
    document,
    log,
  ).extend();
  expect(extend).toHaveBeenCalledTimes(1);
});
