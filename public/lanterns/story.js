(() => {
  const story = document.querySelector('.journey');
  if (!story) return;

  // Keep the complete preview on screen until its replacement is decoded.
  async function loadArt(url, priority = 'auto') {
    const image = new Image();
    image.fetchPriority = priority;
    image.src = url;
    try {
      await image.decode();
      return image;
    } catch {
      return null;
    }
  }

  async function sharpen(preview, priority) {
    if (!preview.dataset.fullSrc) return preview;
    const full = await loadArt(preview.dataset.fullSrc, priority);
    if (!full) return preview;
    full.alt = preview.alt;
    full.className = preview.className;
    full.style.cssText = preview.style.cssText;
    preview.replaceWith(full);
    return full;
  }
  // Ellipses are in painting coordinates so a distant light passes behind
  // these silhouettes even when a phone shows a different crop.
  const skyDetails = {
    graduation: [[.859,.281,.082,.106]],
    nyc: [[.856,.238,.037,.22],[.372,.326,.026,.105]],
    building: [[.805,.433,.079,.142]],
    speaking: [[.68,.282,.082,.166]]
  };
  function projectDetails(layer, stage, opacity) {
    const details = skyDetails[layer.dataset.scene];
    if (!details || !opacity) return [];
    const image = layer.querySelector('.chapter-illustration');
    const plane = image.querySelector('.painting-plane');
    if (plane) {
      const box = plane.getBoundingClientRect();
      return details.map(([x,y,rx,ry])=>({x:box.left-stage.left+x*box.width,
        y:box.top-stage.top+y*box.height,rx:rx*box.width,ry:ry*box.height,opacity}));
    }
    if (!image.naturalWidth) return [];
    const box = image.getBoundingClientRect();
    const scale = Math.max(box.width/image.naturalWidth,box.height/image.naturalHeight);
    const w = image.naturalWidth*scale, h = image.naturalHeight*scale;
    const [fx,fy] = getComputedStyle(image).objectPosition.split(' ').map(n=>parseFloat(n)/100);
    const left = box.left-stage.left+(box.width-w)*fx, top = box.top-stage.top+(box.height-h)*fy;
    return details.map(([x,y,rx,ry])=>({x:left+x*w,y:top+y*h,rx:rx*w,ry:ry*h,opacity}));
  }
  if (new URLSearchParams(location.search).get('view') === 'roadmap') {
    story.classList.add('overview');
    const paper = story.querySelector('.near-lantern');
    const paintings = [...story.querySelectorAll('.chapter-artwork')];
    for (const image of story.querySelectorAll('.chapter-artwork img[data-full-src]')) {
      void sharpen(image).then(drawGallery);
    }
    const observer = new ResizeObserver(drawGallery);
    for (const painting of paintings) {
      const sky = document.createElement('canvas');
      sky.setAttribute('aria-hidden', 'true');
      painting.append(sky);
      observer.observe(painting);
    }
    function drawGallery() {
      if (!paper.naturalWidth) return;
      paintings.forEach((painting, index) => {
        const canvas = painting.querySelector('canvas');
        // The gallery shows complete 16:9 paintings.
        const group = painting.dataset.scene === 'community'
          ? {left:canvas.clientWidth*.36, top:canvas.clientHeight*.35, strength:1} : null;
        window.drawRoadmapLanterns(canvas, paper, index, group, projectDetails(painting, canvas.getBoundingClientRect(), 1));
      });
      story.classList.add('gallery-sky');
    }
    paper.addEventListener('load', drawGallery);
    return;
  }
  const frame = story.querySelector('.journey-frame');
  const layout = story.querySelector('.journey-layout');
  const chapters = [...story.querySelectorAll('.story-chapter')];
  const canvas = frame.querySelector('canvas');
  const studyPose = new URLSearchParams(location.search).get('graduate');
  const art = frame.querySelector('.roadmap-art');
  const scenes = art.querySelector('.roadmap-scenes');
  let nearLantern = art.querySelector('.near-lantern');
  const destination = art.querySelector('.chapter-destination');
  const reflection = story.querySelector('.chapter-reflection');
  const sentence = reflection.textContent;
  const transcript = document.createElement('span');
  transcript.className = 'reflection-transcript';
  transcript.textContent = sentence;
  const phrases = [...reflection.querySelectorAll('.reflection-clause > span')].map(phrase => {
    const text = phrase.textContent;
    const ink = document.createTextNode('');
    const unwritten = document.createElement('span');
    unwritten.className = 'reflection-unwritten';
    unwritten.textContent = text;
    phrase.setAttribute('aria-hidden','true');
    phrase.replaceChildren(ink,unwritten);
    return {text,ink,unwritten};
  });
  reflection.prepend(transcript);
  reflection.hidden = true;
  art.append(reflection);
  const chapterLinks = chapters.map(chapter => chapter.querySelector('.chapter-link'));
  const frames = chapters.map(chapter => {
    const layer = chapter.querySelector('.chapter-artwork').cloneNode(true);
    layer.classList.replace('chapter-artwork', 'roadmap-layer');
    scenes.append(layer);
    return layer;
  });
  const communityLayer = frames.at(-1);
  const releaseWindow = frames[0].querySelector('.release-window');
  const farHand = art.querySelector('.far-hand');
  const nearHand = art.querySelector('.near-hand');
  const hands = art.querySelector('.release-fingers');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const stacked = matchMedia('(max-height:600px)');
  const copyAboveLantern = matchMedia('(max-aspect-ratio:1/1) and (max-width:549px)');
  const clamp = n => Math.max(0,Math.min(1,n));
  const ease = n => { const t = clamp(n); return t*t*(3-2*t); };
  const blend = (a,b,t) => a + (b-a)*t;
  let visible = false;
  let pending = 0;
  let progress = 0;
  let lastPosition = -1;
  let lastTypedCount = 0;
  let lastPaintTime = 0;
  let stops = [];
  let active = -1;
  let heldRim;
  const chapterMotion = frames.map(layer => window.createChapterMotion(layer,schedule));
  const stillCap = skyDetails.graduation;

  const requested = new Set();
  function prepareScenes(index) {
    // A jump to a chapter starts its artwork first, followed by the next two.
    for (let i=index; i<Math.min(index+3,frames.length); i++) {
      if (requested.has(i)) continue;
      requested.add(i);
      const layer = frames[i];
      const priority = i === index ? 'high' : 'low';
      if (i === 0) {
        void sharpen(nearLantern, priority).then(image => {
          nearLantern = image;
          schedule();
        });
        void sharpen(layer.querySelector('.release-held'), priority);
        void loadArt('/lanterns/roadmap/release-hands.webp').then(sheet => {
          if (sheet) art.classList.add('hands-ready');
        });
      }
      if (layer === communityLayer) {
        void loadArt('/lanterns/roadmap/panoramas/community-canopy.webp',priority).then(sky => {
          if (sky) layer.style.setProperty('--tree-sky', 'url("' + sky.src + '")');
        });
      }
      void sharpen(layer.querySelector('img'), priority).then(image => {
        if (layer.dataset.scene === 'speaking') layer.style.setProperty('--speaker-sky', 'url("' + image.src + '")');
        schedule();
      });
    }
  }

  function measureArtwork(stage) {
    const painting = releaseWindow.getBoundingClientRect();
    // Measure the fixed framing, before any camera or character transforms.
    heldRim = {
      x: painting.left - stage.left + painting.width * (1-.705),
      y: painting.top - stage.top + painting.height * .401,
      width: painting.width * .432,
      stageWidth: stage.width,
      stageHeight: stage.height
    };
  }

  // Align each stop with the top of the pinned illustration.
  function measure() {
    measureArtwork(art.getBoundingClientRect());
    lastPosition = -1;
    stops = chapters.map(chapter => chapter.getBoundingClientRect().top + scrollY);
    // The unpin point is the end of the final flight, even after a resize.
    stops.push(layout.getBoundingClientRect().bottom + scrollY - frame.offsetHeight);
    onScroll();
  }

  function onScroll() {
    if (!stops.length) return;
    const following = stops.findIndex(top => top > scrollY);
    const leg = following === -1 ? stops.length-2 : Math.max(0,following-1);
    progress = leg + clamp((scrollY-stops[leg])/Math.max(1,stops[leg+1]-stops[leg]));
    schedule();
  }

  function markChapter(position) {
    const next = Math.round(position);
    if (active !== next) {
      active = next;
      const link = chapterLinks[next];
      destination.hidden = !link;
      reflection.hidden = Boolean(link);
      if (!link) return;
      destination.href = link.href;
      // The pinned view and the static roadmap share one authored caption per scene.
      const caption = link.querySelector('.chapter-caption').cloneNode(true);
      destination.replaceChildren(caption);
      destination.dataset.scene = frames[next].dataset.scene;
      destination.setAttribute('aria-label', caption.querySelector('.chapter-action').textContent.replace(/ →$/, ''));
      destination.setAttribute('aria-description', caption.querySelector('.chapter-title').textContent + '\n' +
        caption.querySelector('.chapter-line').textContent + ' ' + link.querySelector('.chapter-illustration').alt);
    }
  }

  function typeReflection(departure) {
    const fraction = reducedMotion.matches ? 1 : clamp((departure-.50)/.32);
    const count = Math.floor(sentence.length*fraction);
    if (count === lastTypedCount) return;
    lastTypedCount = count;
    let remaining = count;
    for (const {text,ink,unwritten} of phrases) {
      const end = Math.max(0,remaining);
      ink.data = text.slice(0,end);
      unwritten.textContent = text.slice(end);
      unwritten.classList.toggle('reflection-caret', count < sentence.length && remaining > 0 && remaining <= text.length+1);
      remaining -= text.length+1; // Include the space between phrases.
    }
  }

  // Map the group's upper-left boundary from the painting into the moving,
  // cropped frame. The sky above it and to its left stays open for lights.
  function communitySky(strength, stage) {
    if (!strength) return null;
    const rect = communityLayer.querySelector('img').getBoundingClientRect();
    return {
      left: rect.left-stage.left + .36*rect.width,
      top: rect.top-stage.top + .35*rect.height,
      strength
    };
  }

  function paintFlight(position, sky, departure, ascent) {
    const {stageWidth:w, stageHeight:h} = heldRim;
    const gather = reducedMotion.matches ? 0 : ease(position/.052);
    const extend = ease((position-.052)/.11);
    const reachY = h*(.012*gather*(1-extend)-.04*extend);
    const settle = ease((position-.24)/.24);
    const takeoff = ease((position-.12)/.65);
    const follow = ease((position-.33)/.60);
    const distance = Math.max(0, position-.12);
    // The rim rises with the hands. The camera starts to climb after
    // the release, carrying the figure down out of the shot.
    const cameraY = h*.91*ease((position-.23)/.90);
    art.style.setProperty('--release-y', reachY+cameraY+'px');
    art.style.setProperty('--release-lean',(reducedMotion.matches ? 0 : 1.7*gather-3.4*extend+3.8*settle)+'deg');
    art.style.setProperty('--release-extension',reducedMotion.matches ? 1 : 1-.012*gather+.021*extend-.015*settle);
    // Each hand has a single silhouette from pinch to release. The near
    // fingertips support the hoop a little longer, then both wrists relax.
    farHand.style.setProperty('--frame', Math.round(16*ease((position-.095)/.20))*6.25+'%');
    nearHand.style.setProperty('--frame', Math.round(16*ease((position-.13)/.21))*6.25+'%');
    farHand.style.setProperty('--far-roll', -4*settle+'deg');
    nearHand.style.setProperty('--near-roll', 5*settle+'deg');

    // Follow one continuous path across all five cuts. Distance from the
    // camera changes more slowly than the first upward movement.
    const flightFraction = clamp(distance/(frames.length-1-.12));
    // A narrow portrait screen stacks the caption and lantern in the open sky.
    const trackingY = copyAboveLantern.matches ? Math.max(.58*h, .32*h+200) : h*(stacked.matches ? .51 : .455);
    let screenY = blend(heldRim.y+reachY,trackingY,takeoff) - h*(copyAboveLantern.matches ? .035 : .10)*flightFraction;
    let screenX = blend(heldRim.x,w*.205,takeoff) + w*.018*Math.sin(distance*1.7)*follow;
    const cruiseWidth = Math.min(w*.33,h*.34);
    let width = blend(heldRim.width,cruiseWidth,ease((position-.20)/.82))*(1-.07*flightFraction);
    if (sky) {
      const gap = Math.min(w,h)*.025;
      const overlap = ease((screenX + width*.57 + gap - sky.left)/(gap*2));
      screenY = blend(screenY,Math.min(screenY,sky.top-width*.1-gap),overlap*sky.strength);
    }
    // Let the lantern rise first, then recede to about a third of its cruise width.
    const retreat = ease((departure-.12)/.86);
    screenX = blend(screenX,w*.635,ease((departure-.035)/.60));
    screenX = blend(screenX,w*.53,ease((departure-.65)/.35));
    const centerY = blend(screenY-width*.42,h*(w<=h ? .12 : .095),ascent);
    width *= blend(1,.32,retreat);
    screenY = centerY + width*.42;
    nearLantern.style.opacity = 1-.40*ease((departure-.56)/.42);
    nearLantern.style.setProperty('--rim-x', screenX+'px');
    nearLantern.style.setProperty('--rim-y', screenY+'px');
    nearLantern.style.setProperty('--paper-width', width+'px');
    const releaseRock = reducedMotion.matches ? 0 : Math.sin(takeoff*Math.PI*2)*Math.sin(takeoff*Math.PI)*6;
    nearLantern.style.setProperty('--tilt', (5-8*takeoff+releaseRock+3.5*Math.sin(distance*1.7)*follow)+'deg');
    art.classList.toggle('tracking', nearLantern.complete && nearLantern.naturalWidth > 0);
    return {x:screenX, y:centerY, rx:width*.48, ry:width*.55, opacity:ease(departure/.12)};
  }

  function paint(time) {
    pending = 0;
    if (!visible || document.hidden) return;
    const target = reducedMotion.matches ? Math.round(progress) : progress;
    const elapsed = Math.min(48,time-lastPaintTime);
    lastPaintTime = time;
    // Ease coarse wheel events without a running clock or a one-way timeline.
    const settling = !reducedMotion.matches && lastPosition >= 0 && Math.abs(target-lastPosition) > .0006;
    const position = settling ? blend(lastPosition,target,-Math.expm1(-elapsed/64)) : target;
    const lastChapter = frames.length-1;
    const chapterPosition = Math.min(position,lastChapter);
    const departure = clamp(position-lastChapter);
    const ascent = ease(departure/.97);
    const canopyOpacity = 1-ease((departure-.52)/.45);
    const from = Math.floor(chapterPosition);
    if (lastPosition < 0 || from !== Math.floor(lastPosition)) prepareScenes(from);
    const fade = from===0 ? ease((position-.4)/.57) : ease((chapterPosition-from-.06)/.88);
    markChapter(position);
    const stage = art.getBoundingClientRect();
    if (stage.height !== heldRim.stageHeight || stage.width !== heldRim.stageWidth) measureArtwork(stage);
    if(position !== lastPosition) {
      // Let the leaves regain a little color during the climb, independently of the dissolve.
      scenes.style.setProperty('--painting-shadow',from === 0 ? fade : 1);
      scenes.style.setProperty('--canopy-warmth',ease((ascent-.055)/.30));
      const distanceToStop = Math.abs(chapterPosition-Math.round(chapterPosition));
      if (active === frames.length) typeReflection(departure);
      else destination.style.setProperty('--caption-opacity',
        (1-ease((distanceToStop-.30)/.20))*(1-ease(departure/.40)));
      hands.style.opacity = from===0 ? 1-fade : 0;
      frame.style.setProperty('--canopy-drop',ascent*heldRim.stageHeight*.92+'px');
      frames.forEach((layer,i) => {
        layer.style.opacity= i===from ? canopyOpacity : i===from+1 ? fade : 0;
        if (i===from || i===from+1) {
          const offset = (chapterPosition-i)*.065;
          layer.style.setProperty('--pan', offset*heldRim.stageHeight+'px');
          layer.style.setProperty('--overscan', 1+Math.abs(offset)*2.2);
        }
      });
      lastPosition=position;
    }
    for (let i=from; i<=Math.min(from+1,lastChapter); i++) {
      const detail = chapterMotion[i]?.(position-i,reducedMotion.matches);
      if (detail) skyDetails.graduation = [[detail.x,detail.y,detail.rx,detail.ry]];
    }
    if (reducedMotion.matches) skyDetails.graduation = stillCap;
    const groupOpacity = from===lastChapter ? canopyOpacity : from===lastChapter-1 ? fade : 0;
    const sky = communitySky(groupOpacity, stage);
    const lanternOutline = paintFlight(chapterPosition, sky, departure, ascent);
    const flight = chapterPosition / lastChapter;
    const showStudy = Boolean(studyPose && active === 1);
    nearLantern.hidden = showStudy;
    if (showStudy) window.drawWorld(canvas, 0, flight * 12, true, studyPose);
    else {
      const masks = projectDetails(frames[from],stage,1-fade);
      if (fade) masks.push(...projectDetails(frames[from+1],stage,fade));
      if (departure > 0) masks.push(lanternOutline);
      window.drawRoadmapLanterns(canvas, nearLantern, position, sky, masks, departure);
    }
    if (settling) schedule();
  }

  function schedule() {
    if (!pending && visible && !document.hidden) pending = requestAnimationFrame(paint);
  }
  // Switch from the static opening to its animated layers in the same paint.
  const openingFocused = document.activeElement === chapterLinks[0];
  document.documentElement.classList.remove('story-loading');
  story.classList.add('active');
  measure();
  const bounds = frame.getBoundingClientRect();
  if (bounds.bottom > 0 && bounds.top < innerHeight) {
    visible = true;
    paint(performance.now());
    if (openingFocused) destination.focus({ preventScroll: true });
  }
  if(studyPose && location.pathname==='/') scrollTo({top:Math.max(0,stops[1]),behavior:'instant'});
  reducedMotion.addEventListener('change',schedule);
  destination.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (chapters[active]) {
      // Back from a portfolio page should reopen the scene the visitor chose.
      history.replaceState(history.state,'','#' + chapters[active].id);
    }
  });
  story.addEventListener('click',event => {
    if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || !event.target.closest('a[href="#explore"]')) return;
    const target = document.querySelector('#explore') || document.querySelector('#root');
    if (!target) return;
    const firstLink = target.querySelector('a[href]');
    (firstLink || target).focus({preventScroll:true});
  });
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) measure();
  }).observe(frame);
  const observer = new ResizeObserver(measure);
  chapters.forEach(chapter => observer.observe(chapter));
  observer.observe(frame);
  addEventListener('resize',measure);
  addEventListener('graduate-art-ready',schedule);
  addEventListener('chapter-art-ready',schedule);
  nearLantern.addEventListener('load',schedule);
  for (const layer of frames) {
    if (skyDetails[layer.dataset.scene]) layer.querySelector('.chapter-illustration').addEventListener('load',schedule);
  }
  addEventListener('scroll',onScroll,{passive:true});
  document.addEventListener('visibilitychange',schedule);
})();
