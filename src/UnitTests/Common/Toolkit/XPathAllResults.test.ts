import { XPathAllResults } from "../../../Common/Toolkit/XPathAllResults";
import { XPathString } from "../../../Common/Toolkit/XPathString";

test("XPath is evaluated again on every access, i.e. changes of the page are found", () => {
  document.body.innerHTML = '<table id="results"><tbody><tr><td>1</td></tr></tbody></table>';
  const sut = new XPathAllResults(document, new XPathString('//*[@id="results"]//td'));
  expect(sut.xPathNumberOfResults()).toBe(1);

  document.body.innerHTML = '<table id="results"><tbody><tr><td>1</td><td>2</td></tr></tbody></table>';
  expect(sut.xPathNumberOfResults()).toBe(2);

  document.body.innerHTML = "";
  expect(sut.xPathNumberOfResults()).toBe(0);
});
