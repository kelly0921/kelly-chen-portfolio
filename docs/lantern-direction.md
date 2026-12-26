# A lantern journey through Kelly’s portfolio

## The story the portfolio already tells

Kelly founded the Girls Who Code College Loop at Lehigh, helped students reach funded conferences, organized New York gatherings, builds financial systems at Bloomberg, and tests payment ideas with sellers. The common question is personal and specific. What makes the next step easier for the person who comes after me? Use it to select moments. Treat narrative captions as draft editorial copy until Kelly has reviewed their voice.

The public homepage responds with a JavaScript shell to text-only retrieval. The following inventory comes from the route resolver, page components, structured content, and local asset library in this checkout. [Kelly’s portfolio](https://kellychen.dev/)

| Existing destination | Content and behavior to carry forward | Editorial treatment |
| --- | --- | --- |
| Home | Personal snapshot, current pursuits, four audience pathways, affiliations, résumé and contact | Introduce Kelly by name on entry. Follow the cinematic opening with short paths for hiring, trying a product, finding resources, and booking a talk. |
| Experience | Seven engineering, internship or fellowship entries, dates, technologies and outcomes | Keep role and employer visible together. Use the skyline’s vertical rhythm for the chronology. |
| Projects | Selected builds, concepts, product status and calls to action | Lead with a real product screen and a concrete user problem. Distinguish a prototype, a validation effort and a live product using the existing status. |
| Case studies | BeamCash, WebPilot, WriteGuard, ApplyFirst and Curio each have a public hash route. Entries include evidence, figure captions and individual action links. | Use a shared editorial measure and preserve the per-project choice of proof. Screen captures need their full field of view. |
| Community | Lehigh College Loop, RTC Summer Tech Hub, conference access and community photographs | Anchor the campus chapter in a room Kelly helped create. Caption real people and occasions using the existing descriptions. |
| Speaking | Events, formats, topics, presentation photographs and inquiry links | Carry the stage light into the photography and keep event information adjacent. |
| Content | Posts, resource desk, conference planner, partner information and audience data | Keep the tools and their actions prominent. Preserve the separate destinations for free and full planner requests. |

The app maps `#media` to Content, and `#available-resources` and `#partnerships` to sections within it. The old recruiting accelerator path redirects to the dedicated application site. Preserve those entry points, page metadata, mobile navigation, subject-specific email links and the existing résumé PDF. Tandem has structured source material but no dedicated case-study route in the resolver. Route inventory lives in `src/siteRouting.js`, page composition in `src/main.jsx` and editorial facts in `src/portfolioData.js`.

## Three environments for the opening study

A graduate reaches toward a stream of rising lanterns. Her profile, wind-swept hair, tassel and gown catch the light. As the reader scrolls, her shadow becomes the New York skyline and then a speaker holding a microphone. Visitors can retrace the transformation or use the Campus, City and Stage controls to jump to a chapter.

| Moment | What the visitor sees | What gives it meaning |
| --- | --- | --- |
| A gathering begins | A low campus silhouette leaves room for lanterns to climb. A few nearer lights show paper and flame, while distant ones read as points. | At Lehigh, Kelly founded a College Loop that grew to more than 70 members. The room and the people give this opening a reason to exist. |
| The city comes into view | Lit windows pick up the color and spacing of the campus lights. The near roofline slips away faster than the horizon. Keep the same floating lights in view across the transition. | New York connects two sides of the story. Kelly organized six or more RTC events there. Her engineering work and BeamCash experiments give the visitor two different ways into financial technology. |
| A room listens | A wider pool of warm light gives the last lantern glow the scale of a stage. Leave time to read before the frame opens into the portfolio. | Kelly’s talks and conference resources let a conversation travel beyond the people who were present. A speaking photograph or the conference planner can take the visitor further. |

Use a warm ivory serif for narrative hierarchy and a quieter sans serif for links, credits and practical details. Concentrate gold in luminous surfaces. Reserve a calm, dark area behind writing and keep the brightest foreground objects outside that area. A photographed documentary opening would ground the story immediately but would depend on matching viewpoints across unrelated events. The illustrated opening can share a horizon across locations, then hand the visitor to real photographs and working product screens.

## Reference decisions

- SBS describes readers setting their own pace and lingering while the atmosphere continues. Give the lanterns their own clock and derive the environment from scroll position so a visitor can retrace a transition. [SBS on making The Boat](https://www.sbs.com.au/whats-on/article/the-sound-and-vision-of-the-boat/67xsuhjh5)
- Bruno Simon puts personal details inside an explorable place and provides quality controls. Kelly’s campus, city and stage can carry biographical details while ordinary links provide immediate access to her work. [Bruno Simon](https://bruno-simon.com/)
- Halcyon places a tiny pointer invitation beside direct links to work and services. The Cool Moon makes its contact and project pathways visible alongside its identity. Keep motion optional and let visitors choose a practical destination on arrival. [Halcyon](https://mkscreatives.com/portfolio/halcyon/) · [The Cool Moon](https://www.thecoolmoon.com/)
- Lusion gives its visual introduction a clear handoff to selected work. Awwwards’ discussion of Niccolò Miranda’s paper portfolio shows how a material can organize an entire site. Carry the lantern’s light into warm rules, image edges and occasional spotlights as readers reach the portfolio. [Lusion](https://lusion.co/) · [Awwwards editorial reference](https://assets.awwwards.com/awards/gallery/2023/07/HOT-RIGHT-NOW-BOOK-2023.pdf)
- Active Theory’s public homepage requires JavaScript. Its experiments describe virtual objects responding to a physical environment. Here, relationships between objects can establish depth through overlapping silhouettes and shared light. [Active Theory](https://activetheory.net/) · [Active Theory XR experiments](https://xr.activetheory.net/)

## Community treetop

The scrolling scene uses the [original Community illustration](../public/lanterns/roadmap/panoramas/community.webp). The [canopy extension](../public/lanterns/roadmap/panoramas/community-canopy.webp) sits directly above its top edge at the same scale. As the lantern rises, the artwork moves down to reveal the branches and open sky.

<details>
<summary>ImageGen outpainting prompt</summary>

Outpaint ONLY the transparent upper 43.7% of this exact square canvas. Lock the existing opaque lower 56.3% as a fixed background plate at its current size and precise position; preserve every existing pixel there. Continue the existing amber maple branches and foliage seamlessly upward across the horizontal boundary, forming the irregular, rounded treetop on the RIGHT, with clear deep plum dusk sky above the crown. The uppermost foliage should be about a quarter of the canvas height from the top. Match the original painted leaf scale, violet shadows, and the open sky at the left. Same close shot throughout. No reframing, no zoom, no new people or objects, no lanterns or typography. Return an opaque square image the same framing as the supplied canvas.

</details>

## Engineering and review

The repository uses React, Vite, static image assets and hash navigation. A layered Canvas 2D study can test depth using a single camera path, translucent light, and a persistent field of lanterns. Semantic headings, captions and destinations belong in HTML. This approach keeps the prototype independent of React rendering frequency and the existing site's dependencies. Consider ScrollTrigger if a larger sequence needs coordinated timelines. Full 3D becomes worthwhile if the story calls for moving around objects, changing viewpoints or real-time shadows. [GSAP Showcase](https://gsap.com/showcase/) · [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) · [Three.js examples](https://threejs.org/examples/) · [React Three Fiber](https://r3f.docs.pmnd.rs/)

Anthropic’s frontend guidance and Impeccable inform the single visual concept, typographic hierarchy and restrained use of decorative containers. Emil Kowalski’s motion resources are relevant to control feedback. WebdesignSkills’ small-change iteration approach suits comparing two recordings at a time. Vercel’s bundle and rendering guidance applies at React integration. The prototype can use these principles without installing agent packages or a new rendering dependency. [Frontend Design](https://github.com/anthropics/skills/tree/main/skills/frontend-design) · [Impeccable](https://impeccable.style/) · [Emil Kowalski](https://github.com/emilkowalski/skills) · [WebdesignSkills](https://github.com/davidpban/WebdesignSkills) · [Vercel Agent Skills](https://github.com/vercel-labs/agent-skills)

For motion review, hold at both transitions, reverse direction halfway, and watch a near lantern cross each skyline. Check that it retains its trajectory while the background changes. At phone width and increased text size, check that controls and captions fit without obscuring each other. With reduced motion enabled or JavaScript disabled, read the story and follow a destination. When integrating, compare the five case-study destinations, two Content anchors, résumé and contact actions against the inventory above.
