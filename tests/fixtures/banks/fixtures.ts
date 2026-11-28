// The invented statement files in other banks' styles (spec 139b), as text.

const files = import.meta.glob<string>(['./*.ofx', './*.qfx', './*.qbo', './*.csv'], {
  query: '?raw',
  import: 'default',
  eager: true,
});

export function bankFixture(name: string): string {
  const text = files[`./${name}`];
  if (text === undefined) throw new Error(`No fixture file ${name}`);
  return text;
}
