// Draw the landscape once at high resolution. Only the finished canvas moves.
(() => {
  const canvas = document.querySelector('#landscape');
  const ctx = canvas.getContext('2d');
  function draw() {
    let seed = 346;
    const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const dark = document.documentElement.dataset.theme === 'dark';
    const colours = dark
      ? ['#42436b','#515584','#656ba2','#878ac3','#b1b4df']
      : ['#dbd9ee','#b9b9df','#898dc1','#535e98','#2b345e'];
    ctx.clearRect(0, 0, 1200, 720);
    ctx.fillStyle = dark ? '#ded8ff' : '#c2b4e5';
    ctx.beginPath();
    ctx.arc(730, 237, 124, 0, 2 * Math.PI);
    ctx.fill();

    // Midpoint displacement gives each ridge a different craggy silhouette.
    function ridge(x, y, endX, endY, variation) {
      if (endX - x < 3) return ctx.lineTo(endX, endY);
      const midX = (x + endX) / 2;
      const midY = (y + endY) / 2 + (random() - .5) * variation;
      ridge(x, y, midX, midY, variation * .61);
      ridge(midX, midY, endX, endY, variation * .61);
    }
    const profiles = [
      [374,325,239,290,181,324,367,340,281,327,381],
      [410,355,330,250,341,381,415,360,305,350,390],
      [426,382,322,363,388,461,408,366,378,319,359],
      [407,424,371,407,459,493,516,470,429,395,421],
      [532,525,498,527,556,556,519,489,453,468,410]
    ];
    profiles.forEach((heights, layer) => {
      ctx.beginPath();
      ctx.moveTo(0, heights[0]);
      heights.slice(1).forEach((h, i) => ridge(i*120, heights[i], (i+1)*120, h, 74-layer*11));
      ctx.lineTo(1200,720);
      ctx.lineTo(0,720);
      const mist = ctx.createLinearGradient(0, 285 + layer*60, 0, 515 + layer*54);
      mist.addColorStop(0, colours[layer]);
      mist.addColorStop(1, dark ? '#2a2c49' : '#eeedf8');
      ctx.fillStyle = mist;
      ctx.fill();
    });
    // Fine stippling breaks up the flat colour like a printed illustration.
    const pixels = ctx.getImageData(0,0,1200,720);
    for (let i=0; i<pixels.data.length; i+=4) {
      if (!pixels.data[i+3]) continue;
      const grain = (random() - .5) * 40;
      for (let j=0; j<3; j++) pixels.data[i+j] += grain;
    }
    ctx.putImageData(pixels,0,0);
    ctx.strokeStyle = colours[4];
    ctx.lineWidth = 3;
    for (const [x,y,w] of [[328,150,16],[381,118,22],[435,146,12]]) {
      ctx.beginPath();
      ctx.moveTo(x-w,y-7);
      ctx.quadraticCurveTo(x-4,y-6,x,y);
      ctx.quadraticCurveTo(x+4,y-9,x+w,y-11);
      ctx.stroke();
    }
  }
  draw();
  new MutationObserver(draw).observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
})();
