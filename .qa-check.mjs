// QA: verify the horizontal sequence layout + transparent hand-sign styling
export default async function run(page, ui) {
  await page.waitForTimeout(600); // let deferred scripts + fonts settle

  const results = {};

  // Type a sentence containing dictionary words + an unknown word to spell
  await page.fill('#text-input', 'hello hospital google');
  await page.dispatchEvent('#text-input', 'input');
  await page.waitForTimeout(200);

  // Press "Show Signs"
  await page.click('.translate-btn');
  await page.waitForTimeout(900);

  results.structure = await page.evaluate(() => {
    const seq = document.querySelector('.sign-sequence');
    const pills = [...document.querySelectorAll('.word-pill')];
    const stars = [...document.querySelectorAll('.star-separator')];
    if (!seq) return { error: 'no .sign-sequence rendered' };

    const cs = getComputedStyle(seq);
    const firstPill = pills[0] && pills[0].getBoundingClientRect();
    const secondPill = pills[1] && pills[1].getBoundingClientRect();

    const img = document.querySelector('.letter-image');
    const imgCs = img ? getComputedStyle(img) : null;

    const keyImg = document.querySelector('.key-sign-image');
    const keyCs = keyImg ? getComputedStyle(keyImg) : null;

    return {
      sequenceDisplay: cs.display,
      sequenceDirection: cs.flexDirection,
      sequenceWrap: cs.flexWrap,
      sequenceGap: cs.gap,
      pillCount: pills.length,
      starCount: stars.length,
      starFontSize: stars[0] ? getComputedStyle(stars[0]).fontSize : null,
      pillsOnSameRow: !!(firstPill && secondPill && Math.abs(firstPill.top - secondPill.top) < 6),
      firstPillText: pills[0] ? pills[0].innerText : null,
      pillSample: pills.map(p => p.innerText.trim()).slice(0, 5),
      // Layout sanity: no pill taller than it is wide (i.e. not a vertical column)
      pillHeights: pills.map(p => Math.round(p.getBoundingClientRect().height)),
      pillWidths: pills.map(p => Math.round(p.getBoundingClientRect().width)),
      // Sign image styling
      letterImg: img ? {
        w: imgCs.width, h: imgCs.height,
        background: imgCs.backgroundColor,
        borderWidth: imgCs.borderTopWidth,
        mixBlend: imgCs.mixBlendMode,
        filter: imgCs.filter.slice(0, 60)
      } : null,
      keyboardImg: keyImg ? {
        w: keyCs.width, h: keyCs.height,
        background: keyCs.backgroundColor,
        borderWidth: keyCs.borderTopWidth,
        mixBlend: keyCs.mixBlendMode,
        filter: keyCs.filter.slice(0, 60)
      } : null
    };
  });

  // Screenshot the output section
  const out = await page.$('.output-section');
  if (out) await out.screenshot({ path: '.qa-output.png' });

  // Screenshot the keyboard strip
  const kb = await page.$('.keyboard-container');
  if (kb) await kb.screenshot({ path: '.qa-keyboard.png' });

  return results;
}
