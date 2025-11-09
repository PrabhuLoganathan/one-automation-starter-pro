export class AppHome {
  get loginField() { return $('~login'); }
  async isLoaded() { return (await this.loginField).isExisting(); }
}
