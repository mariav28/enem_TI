export class Activity {
  constructor(
    public readonly id: string,
    public readonly title: string,
    public readonly description: string,
    public readonly imageUrl: string,
    public readonly imageAlt: string,
    public readonly difficulty: 'Easy' | 'Moderate' | 'Hard',
    public readonly icon: string,
  ) {}
}
