/**
 * NumberHelper
 */
export class NumberHelper {
  public static coerce(limitMin: number, limitMax: number, value: number): number {
    var coercedValue = value;
    if (value > limitMax) coercedValue = limitMax;
    else if (value < limitMin) coercedValue = limitMin;
    return coercedValue;
  }

  public static getNumberFromNode(node: HTMLElement, decimalPoint = ','): number {
    let current: Element = node;
    while (current.firstElementChild) current = current.firstElementChild;
    return this.getNumberFromString(current.textContent ?? '', decimalPoint);
  }

  public static getNumberFromString(str: string, decimalPoint = ','): number {
    var sNum;
    var num: number = 0;
    // infoMessage(4, 'getNumberFromString(): started: string: ' + str);
    if (str) {
      switch (decimalPoint) {
        case '.':
          sNum = str;
          break;
        case ',':
        /* falls through */
        default:
          sNum = str.replace(/\./g, '');
          sNum = sNum.replace(/\,/g, '.');
          break;
      }
      num = parseFloat(sNum);
    }
    return num;
  }

  public static getAWP(ep: number, tp: number): number {
    return Number(Math.round((2 * ep * tp) / (ep + tp)));
  }
}
