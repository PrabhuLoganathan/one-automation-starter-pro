import { expect } from 'chai';
import { AppHome } from '../pageobjects/AppHome';

describe('Native app sanity', () => {
  it('should find an element by accessibility id', async () => {
    const home = new AppHome();
    expect(await home.isLoaded()).to.equal(true);
  });
});
