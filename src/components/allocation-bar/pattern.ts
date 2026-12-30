/** Reuse a segment's texture in its legend, independent of the category fill. */
export function allocationPattern(index: number, ink = '#111b') {
  const stripe = (angle: number) =>
    `repeating-linear-gradient(${angle}deg, transparent 0 3px, ${ink} 3px 4.5px, transparent 4.5px 6px)`
  const dots = `radial-gradient(circle, ${ink} 1.25px, transparent 1.5px)`
  const checks = `conic-gradient(${ink} 25%, transparent 0 50%, ${ink} 0 75%, transparent 0)`
  const patterns = [
    stripe(135),
    dots,
    stripe(45) + ', ' + stripe(135),
    stripe(90),
    stripe(45),
    stripe(0),
    stripe(90) + ', ' + stripe(0),
    checks,
  ]
  const backgroundImage = patterns[index % patterns.length] ?? stripe(135)
  if (backgroundImage === dots) {
    // Center each row in its half of the bar, including in the small legend swatch.
    return { backgroundImage, backgroundSize: 'min(50%, 6px) 50%', backgroundRepeat: 'round repeat' }
  }
  return { backgroundImage, backgroundSize: backgroundImage === checks ? '6px 6px' : 'auto' }
}
