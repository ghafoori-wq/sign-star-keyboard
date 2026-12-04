// QA: verify canvas white-background removal + keyboard tile styling
export default async function run(page, ui) {
  await page.waitForTimeout(1500);

  const results = {};

  results.transparency = await page.evaluate(async () => {
    const keyImgs = [...document.querySelectorAll('.key-sign-image')];
    const preview = document.getElementById('sign-preview-image');
    const all = keyImgs.concat(preview ? [preview] : []);

    const dataUrlCount = all.filter(i => i.src.startsWith('data:image/png')).length;

    // Count opaque near-white pixels in the first transparent key image
    const decode = (src) => new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.src = src;
    });

    const sample = keyImgs[0];
    let whitePixels = null;
    let totalPixels = null;
    if (sample && sample.src.startsWith('data:')) {
      const img = await decode(sample.src);
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
      whitePixels = 0;
      totalPixels = px.length / 4;
      for (let i = 0; i < px.length; i += 4) {
        if (px[i + 3] > 0 && px[i] > 230 && px[i + 1] > 230 && px[i + 2] > 230) whitePixels++;
      }
    }

    return {
      keyImageCount: keyImgs.length,
      convertedCount: dataUrlCount,
      sampleLetter: sample && sample.getAttribute('data-letter'),
      sampleWhitePixels: whitePixels,
      sampleTotalPixels: totalPixels
    };
  });

  results.styles = await page.evaluate(() => {
    const letter = document.querySelector('.key-letter');
    const keyImg = document.querySelector('.key-sign-image');
    const key = document.querySelector('.keyboard-key');
    const mod = document.querySelector('.shift-key');
    const cs = getComputedStyle(letter);
    const kcs = getComputedStyle(keyImg);
    const keyCs = getComputedStyle(key);
    const modCs = getComputedStyle(mod);
    return {
      letterFontSize: cs.fontSize,
      letterWeight: cs.fontWeight,
      letterTransform: cs.textTransform,
      letterColor: cs.color,
      keyImgSize: [kcs.width, kcs.height],
      keyImgBackground: kcs.backgroundColor,
      keyBackground: keyCs.backgroundColor,
      keyRadius: keyCs.borderRadius,
      keyHeight: keyCs.height,
      modBackground: modCs.backgroundColor,
      modRadius: modCs.borderRadius,
      containerBackground: getComputedStyle(document.querySelector('.keyboard-container')).backgroundImage
    };
  });

  // Storyboard check: type a sentence, press Show Signs, check timeline letter images
  await page.fill('#text-input', 'hello google');
  await page.dispatchEvent('#text-input', 'input');
  await page.click('.translate-btn');
  await page.waitForTimeout(1200);

  results.timeline = await page.evaluate(() => {
    const letterImgs = [...document.querySelectorAll('.letter-image')];
    return {
      count: letterImgs.length,
      converted: letterImgs.filter(i => i.src.startsWith('data:image/png')).length,
      pills: document.querySelectorAll('.word-pill').length
    };
  });

  await page.screenshot({ path: '.qa-transparent-full.png', fullPage: false, timeout: 60000 });
  const kb = await page.$('.keyboard-container');
  if (kb) await kb.screenshot({ path: '.qa-transparent-kb.png' });

  return results;
}
