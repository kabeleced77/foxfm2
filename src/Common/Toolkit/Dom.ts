export interface IDom {
  dom(): Document;
}

export class Dom implements IDom {
  constructor(private readonly domField: Document) {}

  public dom(): Document {
    return this.domField;
  }
}
