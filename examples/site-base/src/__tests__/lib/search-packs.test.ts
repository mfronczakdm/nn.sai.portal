import {
  getSearchPack,
  itemMatchesQuery,
  listSearchPackSiteNames,
  relevanceScore,
  resolveSearchSiteName,
  selectAiSearchInsight,
  toSiteAwareHref,
} from '@/lib/search-packs';

jest.mock('lucide-react', () => {
  const Icon = () => null;
  return new Proxy(
    {},
    {
      get: () => Icon,
    }
  );
});

const KNOWN = listSearchPackSiteNames();

describe('search pack registry', () => {
  it('registers quanex, era, amesburytruth, pillsburylaw, amkor, atlanta-apparel, lcmc, and mcw', () => {
    expect(KNOWN.sort()).toEqual(
      ['amesburytruth', 'amkor', 'atlanta-apparel', 'era', 'lcmc', 'mcw', 'pillsburylaw', 'quanex'].sort()
    );
  });

  it('resolves packs by siteName (case-insensitive)', () => {
    expect(getSearchPack('Quanex').siteName).toBe('quanex');
    expect(getSearchPack('ERA').brandName).toBe('ERA');
    expect(getSearchPack('pillsburylaw').brandName).toBe('Pillsbury');
  });

  it('does not silently reuse Pillsbury when siteName is missing', () => {
    const pack = getSearchPack(null);
    expect(pack.siteName).not.toBe('pillsburylaw');
    expect(KNOWN).toContain(pack.siteName);
  });
});

describe('resolveSearchSiteName (shared editing host)', () => {
  it('prefers a known URL site over a mismatched Sitecore siteName', () => {
    expect(
      resolveSearchSiteName({
        sitecoreSite: 'pillsburylaw',
        pathname: '/quanex/en/Search-Results',
        knownSites: KNOWN,
      })
    ).toBe('quanex');
  });

  it('uses Sitecore siteName on custom-domain content paths', () => {
    expect(
      resolveSearchSiteName({
        sitecoreSite: 'quanex',
        pathname: '/Products/Insulating-Glass-Spacers/Super-Spacer',
        knownSites: KNOWN,
      })
    ).toBe('quanex');
  });

  it('honors an explicit override', () => {
    expect(
      resolveSearchSiteName({
        override: 'era',
        sitecoreSite: 'quanex',
        pathname: '/quanex/en/search',
        knownSites: KNOWN,
      })
    ).toBe('era');
  });
});

describe('toSiteAwareHref', () => {
  it('prefixes catalog hrefs on a shared-host /site/locale URL and hyphenates spaces', () => {
    expect(
      toSiteAwareHref(
        '/Products/Insulating Glass Spacers/Super Spacer',
        '/quanex/en/Search-Results',
        KNOWN
      )
    ).toBe('/quanex/en/Products/Insulating-Glass-Spacers/Super-Spacer');
  });

  it('leaves content-root hrefs unchanged on custom domains', () => {
    expect(
      toSiteAwareHref('/Products/Insulating Glass Spacers/Super Spacer', '/Search-Results', KNOWN)
    ).toBe('/Products/Insulating-Glass-Spacers/Super-Spacer');
  });
});

describe('Quanex catalog matching', () => {
  const pack = getSearchPack('quanex');

  it('returns Super Spacer for warm-edge IG queries and never Pillsbury lawyers', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'warm-edge spacer for residential IG', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /super spacer/i.test(item.title))).toBe(true);
    expect(
      hits.every((item) => !/lawyer|abate|pillsbury/i.test(`${item.title} ${item.href}`))
    ).toBe(true);
  });

  it('selects application-aware IG insight copy', () => {
    const insight = selectAiSearchInsight('Super Spacer vs Duralite', pack.insightRules);
    expect(insight?.id).toBe('ai-ig-spacers');
    expect(insight?.headline.toLowerCase()).toMatch(/ig spacer|plant/);
  });

  it('does not leak Pillsbury popular searches', () => {
    const joined = pack.popularSearches.join(' ').toLowerCase();
    expect(joined).not.toMatch(/lawyer|saudi|export-control|mark abate/);
  });
});

describe('Amkor catalog matching', () => {
  const pack = getSearchPack('amkor');

  it('returns S-Connect and FCBGA for AI packaging queries, not Quanex spacers', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'S-Connect for AI accelerators', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /s-connect/i.test(item.title))).toBe(true);
    expect(
      hits.every((item) => !/super spacer|duralite|quanex/i.test(`${item.title} ${item.href}`))
    ).toBe(true);
  });

  it('selects AI interconnect insight copy', () => {
    const insight = selectAiSearchInsight('S-Connect for AI accelerators', pack.insightRules);
    expect(insight?.id).toBe('ai-amkor-ai');
    expect(insight?.headline.toLowerCase()).toMatch(/interconnect|package/);
  });

  it('selects careers insight for talent queries', () => {
    const insight = selectAiSearchInsight('engineering careers in Arizona', pack.insightRules);
    expect(insight?.id).toBe('ai-amkor-careers');
  });

  it('selects Memory insight and catalog for memory packaging queries', () => {
    const insight = selectAiSearchInsight('Tell me about Amkor memory packaging', pack.insightRules);
    expect(insight?.id).toBe('ai-amkor-memory');
    expect(insight?.citations[0]?.href).toBe('/Packaging/Memory');
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'Tell me about Amkor memory packaging', pack.bucketSynonyms)
    );
    expect(hits.some((item) => item.href === '/Packaging/Memory')).toBe(true);
  });

  it('selects careers insight for “help me find a career”', () => {
    const insight = selectAiSearchInsight('help me find a career', pack.insightRules);
    expect(insight?.id).toBe('ai-amkor-careers');
  });

  it('returns Careers pages for talent queries, not Quanex products', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'engineering careers in Arizona', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /careers/i.test(item.title))).toBe(true);
    expect(
      hits.every((item) => !/super spacer|duralite|quanex/i.test(`${item.title} ${item.href}`))
    ).toBe(true);
  });

  it('does not leak Quanex or Pillsbury popular searches', () => {
    const joined = pack.popularSearches.join(' ').toLowerCase();
    expect(joined).not.toMatch(/super spacer|lawyer|mark abate/);
  });
});

describe('LCMC catalog matching', () => {
  const pack = getSearchPack('lcmc');

  it('returns ENT, WJMC, and Moreau for ENT queries, not Quanex products', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'ENT West Jefferson', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /gabrielle moreau/i.test(item.title))).toBe(true);
    expect(hits.some((item) => /west jefferson medical center/i.test(item.title))).toBe(true);
    expect(hits.some((item) => /ears, nose and throat/i.test(item.title))).toBe(true);
    expect(
      hits.every((item) => !/super spacer|duralite|quanex|pillsbury/i.test(`${item.title} ${item.href}`))
    ).toBe(true);
  });

  it('maps West Jefferson Medical Clinic to the hospital campus', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'West Jefferson Medical Clinic', pack.bucketSynonyms)
    );
    expect(hits.some((item) => item.id === 'lcmc-wjmc')).toBe(true);
  });

  it('selects ENT insight for sinus queries', () => {
    const insight = selectAiSearchInsight('sinus specialist near me', pack.insightRules);
    expect(insight?.id).toBe('ai-lcmc-ent');
    expect(insight?.citations.some((c) => /moreau/i.test(c.title))).toBe(true);
  });

  it('puts Moreau and Lirette in Care-Aware guidance for sinus near West Jefferson', () => {
    const insight = selectAiSearchInsight(
      'I need someone for sinus problems near West Jefferson',
      pack.insightRules
    );
    expect(insight?.id).toBe('ai-lcmc-ent');
    expect(insight?.citations.some((c) => /gabrielle moreau/i.test(c.title))).toBe(true);
    expect(insight?.citations.some((c) => /dominic lirette/i.test(c.title))).toBe(true);
    expect(insight?.citations[0]?.href).toBe('/Find-a-Provider/Gabrielle-Moreau-MD');
  });

  it('does not leak Quanex or Pillsbury popular searches', () => {
    const joined = pack.popularSearches.join(' ').toLowerCase();
    expect(joined).toMatch(/ent west jefferson/);
    expect(joined).not.toMatch(/super spacer|lawyer|mark abate/);
  });
});

describe('Atlanta Apparel catalog matching', () => {
  const pack = getSearchPack('atlanta-apparel');

  it('returns October exhibitors and events, not Quanex products', () => {
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'october', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /anna ober/i.test(item.title))).toBe(true);
    expect(hits.some((item) => /outdoor living trends talk/i.test(item.title))).toBe(true);
    expect(
      hits.every((item) => !/super spacer|duralite|quanex/i.test(`${item.title} ${item.href}`))
    ).toBe(true);
  });

  it('selects register insight for registration queries', () => {
    const insight = selectAiSearchInsight('How do I register for October market?', pack.insightRules);
    expect(insight?.id).toBe('ai-aa-register');
    expect(insight?.learnMoreHref).toBe('/Visit/Registration');
  });

  it('selects events insight for “What is happening in October?”', () => {
    const insight = selectAiSearchInsight('What is happening in October?', pack.insightRules);
    expect(insight?.id).toBe('ai-aa-events');
  });

  it('selects events insight for Outdoor Living Trends Talk', () => {
    const insight = selectAiSearchInsight('Outdoor Living Trends Talk', pack.insightRules);
    expect(insight?.id).toBe('ai-aa-events');
  });

  it('uses absolute Unsplash URLs for exhibitor product thumbs', () => {
    const ober = pack.catalog.find((item) => item.id === 'aa-exh-anna-ober');
    const srcs = ober?.matchingProducts?.map((p) => p.imageSrc) ?? [];
    expect(srcs.length).toBeGreaterThan(0);
    expect(srcs.every((src) => src?.startsWith('https://images.unsplash.com/'))).toBe(true);
  });
});

describe('MCW catalog', () => {
  const pack = getSearchPack('mcw');

  it('resolves the mcw pack instead of Quanex', () => {
    expect(pack.siteName).toBe('mcw');
    expect(pack.brandName).toBe('Medical College of Wisconsin');
  });

  it('answers an ENT lookup with Moreau and Lirette', () => {
    const hits = pack.catalog.filter((entry) =>
      itemMatchesQuery(entry, 'Help me find an ENT', pack.bucketSynonyms)
    );
    expect(hits.some((entry) => entry.id === 'mcw-moreau')).toBe(true);
    expect(hits.some((entry) => entry.id === 'mcw-lirette')).toBe(true);
    expect(hits.some((entry) => /super spacer/i.test(entry.title))).toBe(false);
    expect(selectAiSearchInsight('Help me find an ENT', pack.insightRules)?.id).toBe('ai-mcw-ent');
  });

  it('answers a child sore-throat question with pediatrics before ENT-only guidance', () => {
    const query = 'what do I do if my son has a sore throat';
    const hits = pack.catalog.filter((entry) =>
      itemMatchesQuery(entry, query, pack.bucketSynonyms)
    );
    expect(hits.some((entry) => entry.id === 'mcw-pediatrics')).toBe(true);
    expect(hits.some((entry) => entry.id === 'mcw-raman')).toBe(true);
    expect(hits.some((entry) => entry.id === 'mcw-nurse')).toBe(true);
    expect(selectAiSearchInsight(query, pack.insightRules)?.id).toBe('ai-mcw-child-throat');
    expect(selectAiSearchInsight(query, pack.insightRules)?.learnMoreHref).toBe(
      '/our-services/pediatrics-and-child-health/urgent-care-the-er-or-your-pediatrician'
    );
  });

  it.each([
    ['My child is fighting a fever', 'mcw-topic-fever', 'ai-mcw-child-fever'],
    ['Should we go to urgent care or the ER', 'mcw-topic-where', 'ai-mcw-where-to-go'],
    ['My child keeps getting ear infections', 'mcw-topic-recurring', 'ai-mcw-recurring'],
    ['My child keeps getting stomachaches', 'mcw-topic-recurring', 'ai-mcw-recurring'],
    ['My child keeps getting headaches', 'mcw-topic-recurring', 'ai-mcw-recurring'],
    ['My child is hard to understand', 'mcw-topic-milestones', 'ai-mcw-milestones'],
    ['My teen seems anxious', 'mcw-topic-teen', 'ai-mcw-teen'],
    ['We have been referred to a specialist', 'mcw-topic-referral', 'ai-mcw-referral'],
    ['My child has a new diagnosis', 'mcw-topic-diagnosis', 'ai-mcw-diagnosis'],
    ['How do I prepare my child for a blood test', 'mcw-topic-prepare', 'ai-mcw-prepare'],
    ["What if I'm worried but don't know whether it's serious", 'mcw-topic-unsure', 'ai-mcw-unsure'],
  ])('ranks the pediatrics health topic first for “%s”', (query, itemId, insightId) => {
    const hits = pack.catalog
      .filter((entry) => itemMatchesQuery(entry, query, pack.bucketSynonyms))
      .sort(
        (a, b) =>
          relevanceScore(b, query, null, pack.bucketSynonyms, pack.featuredLob) -
          relevanceScore(a, query, null, pack.bucketSynonyms, pack.featuredLob)
      );
    expect(hits[0]?.id).toBe(itemId);
    expect(hits[0]?.href.startsWith('/our-services/pediatrics-and-child-health/')).toBe(true);
    expect(selectAiSearchInsight(query, pack.insightRules)?.id).toBe(insightId);
    expect(selectAiSearchInsight(query, pack.insightRules)?.learnMoreHref).toBe(hits[0]?.href);
  });

  it.each([
    ['Biochemistry PhD', 'mcw-biochemistry', 'ai-mcw-biochemistry', '/Education/Schools-and-Programs/Graduate-School/Doctoral-Programs/Biochemistry-PhD-Program'],
    [
      'graduate programs with a life balance or flexibility of study types',
      'mcw-graduate-school',
      'ai-mcw-flexibility',
      '/Education/Schools-and-Programs',
    ],
    [
      'ability to do research',
      'mcw-biochemistry',
      'ai-mcw-research',
      '/Education/Schools-and-Programs/Graduate-School/Doctoral-Programs/Biochemistry-PhD-Program',
    ],
  ])('ranks an Education program first for “%s”', (query, itemId, insightId, learnMoreHref) => {
    const hits = pack.catalog
      .filter((entry) => itemMatchesQuery(entry, query, pack.bucketSynonyms))
      .sort(
        (a, b) =>
          relevanceScore(b, query, null, pack.bucketSynonyms, pack.featuredLob) -
          relevanceScore(a, query, null, pack.bucketSynonyms, pack.featuredLob)
      );
    expect(hits[0]?.id).toBe(itemId);
    expect(hits[0]?.href.startsWith('/Education')).toBe(true);
    expect(selectAiSearchInsight(query, pack.insightRules)?.id).toBe(insightId);
    expect(selectAiSearchInsight(query, pack.insightRules)?.learnMoreHref).toBe(learnMoreHref);
  });
});

describe('Pillsbury catalog isolation', () => {
  it('still matches lawyer bios on pillsburylaw', () => {
    const pack = getSearchPack('pillsburylaw');
    const hits = pack.catalog.filter((item) =>
      itemMatchesQuery(item, 'Mark Abate intellectual property', pack.bucketSynonyms)
    );
    expect(hits.some((item) => /mark abate/i.test(item.title))).toBe(true);
  });
});
