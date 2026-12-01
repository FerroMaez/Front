const COLORS = ['#ff4444', '#ffcc00', '#44cc44', '#4488ff', '#ff44cc', '#ff8800']
const BULB_COUNT = 28

export default function ChristmasLights() {
  return (
    <div className="christmas-lights" aria-hidden="true">
      <div className="lights-wire">
        {Array.from({ length: BULB_COUNT }, (_, i) => (
          <span
            key={i}
            className="bulb"
            style={{
              '--bulb-color': COLORS[i % COLORS.length],
              animationDelay: `${(i % 3) * 0.4}s`,
            }}
          />
        ))}
      </div>
    </div>
  )
}
