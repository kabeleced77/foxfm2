export interface ICheckboxViewModel {
  state: boolean;
  label: string;
}

export class CheckboxViewModel implements ICheckboxViewModel {
  public state: boolean;
  public label: string;

  constructor(state: boolean, label: string) {
    this.state = state;
    this.label = label;
  }
}
