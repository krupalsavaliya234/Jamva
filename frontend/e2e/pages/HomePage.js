export class HomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'JAMVA – Restaurant OS' });
    this.foundationNotice = page.getByText(
      'Application foundation initialized. Feature modules are not yet implemented.'
    );
  }

  async goto() {
    await this.page.goto('/');
  }
}
