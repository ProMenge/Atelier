# Art direction — Corbel & Ash

All images on the site are AI-generated for a fictional studio. They must look like one
photographer shot one body of work over ten years.

## The look
- **Light:** natural daylight only. Low sun (early morning, late afternoon) or soft overcast. No night shots, no artificial blue hour glow, no HDR.
- **Palette:** limewash white, warm grey granite, honey-to-silver larch, oxidised steel, muted sage planting, pale Atlantic sky. No saturated blues, no neon, no teal-orange grading.
- **Camera:** architectural photography, full-frame, 24–50 mm tilt-shift, verticals corrected, eye level or slightly low. Calm, symmetrical or deliberately off-centre compositions with generous negative space.
- **Finish:** fine film grain, gentle contrast, slightly lifted blacks, true whites. Looks printed in a monograph.
- **People:** usually none in buildings. If present, small, blurred, mid-distance. Portraits: black and white, window light, neutral clothing, plain plaster background, calm expression, chest-up.

## Never
- Text, logos, signage, watermarks, brand names, recognisable real buildings or real architects.
- Furniture showroom clutter, plastic plants, lens flare, drone super-wide fisheye, render-like CGI gloss.
- Swimming-pool-real-estate clichés, glass mansions, luxury-car props.

## How prompts are built
Each prompt in `prompts.json` is a full scene sentence (shot, subject, setting, light, lens).
The script prepends the shared `style` block from `prompts.json` to every prompt and asks for the listed aspect ratio.
Keep subjects consistent with the project facts on the site (location, materials, year).
