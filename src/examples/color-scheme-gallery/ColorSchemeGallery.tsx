import { families } from './palettes';
import { PaletteRow } from './PaletteRow';

export function ColorSchemeGallery() {
  return (
    <main className="h-full overflow-auto p-3">
      <div className="grid md:grid-cols-3 gap-4">
        {families.map((family) => (
          <section key={family.name}>
            <h2 className="font-semibold">{family.name}</h2>
            <p className="text-xs md:min-h-8">{family.description}</p>
            {family.palettes.map((palette) => (
              <PaletteRow key={palette.name} {...palette} />
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
