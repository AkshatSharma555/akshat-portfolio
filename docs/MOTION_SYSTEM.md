# Motion conventions

## Batch 03 • 15 December 2026

The landing mounts ShinyText on the surname and a 64s linear orbit only while visible, motion-enabled and using a fine hover pointer. The headline and metrics are static. Shared reveals animate the copy and portrait. PillNav uses GSAP only for fine-pointer hover, with no width entrance. The 46s marquee stops on hover or outside the viewport and wraps a single list when paused or reduced. Touch retains the readable text and still portrait framing.

## Shared policy

- Native fragment links and scroll padding preserve URL history, keyboard focus and touch behavior. The projects track uses scroll snapping and motion-safe smooth scroll. Keep Lenis deferred. These interactions do not need another animation loop, wheel interception or GSAP synchronization.
- src/hooks/useMotion.ts subscribes to live media-query changes. useStaticMotion combines OS reduction with a session pause flag. The header offers Pause animations / Resume animations unless the OS already requests reduced motion. User pause stops decorative loops and reveals. Native scroll remains governed by the OS setting. Theme persistence remains independent.
- useReveal supplies Framer Motion with a 14px entrance, 460ms duration, 55ms stagger capped at four steps, cubic-bezier(.22,1,.36,1), once per viewport entry sequence. Static mode renders final opacity and position immediately. CSS handles 160ms feedback and 240ms surface depth. Avoid transition-all on Framer transforms.
- Hero, About, marquee and service effects observe visibility. Ambient removes continuous Framer drivers when inactive. ShinyText becomes plain text when inactive. TextType and VariableProximity are outside the current landing render path. The marquee contains one accessible list. Its visual copy is aria-hidden, hover pauses scrolling, and static mode wraps the complete list. About keeps its ordered labels static and runs a single 42s CSS orbit only while visible, motion-enabled and using a fine hover pointer. Skills uses only a shared heading reveal so all categories remain accessible during fast scroll.
- OS reduction disables CSS animations, transitions and smooth scrolling. Disable creative JS effects at their source. Do not rely on CSS to stop a canvas or JS timer. Keyboard and native links must always work.
- Validate default, paused, resumed, reduced on load and live changes. Check for stranded invisible text, trapped focus, duplicate listeners and hidden animation loops. Profile sustained frame costs on real devices before expanding effects.
