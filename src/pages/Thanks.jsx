import { Photo, Action } from '../components/SiteSections';
export default function Thanks() {
  return (
    <section className="thanks">
      <Photo src="/img/concept/oak-wardrobe.jpg" alt="" />
      <h1>
        Faleminderit<em>!</em>
      </h1>
      <p>
        E morëm kërkesën tuaj. Do t’ju telefonojmë për të diskutuar projektin dhe për të caktuar një
        takim në Ferizaj.
      </p>
      <Action to="/" pill>
        Kthehu në kryefaqe
      </Action>
    </section>
  );
}
