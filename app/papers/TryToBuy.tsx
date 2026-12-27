'use client'

import { useState } from 'react'

// A worked example with six people, so the difference can be felt. No real balances.
const ROOM = [110, 68, 42, 16, 10]

export function TryToBuy() {
  const [spend, setSpend] = useState(1500)
  const share = Math.round((100 * spend) / (spend + 500))
  return (
    <div className="try">
      <label htmlFor="buy">
        <span>Try to buy the vote. Drag to spend more tokens.</span>
        <output htmlFor="buy">{spend.toLocaleString('en-US')} tokens</output>
      </label>
      <input id="buy" type="range" min={100} max={5000} step={100} value={spend} onChange={(e) => setSpend(Number(e.target.value))} />
      <div className="two">
        <div>
          <h3>Where votes are bought<b>You hold {share}% of the vote</b></h3>
          <div className="vb" aria-hidden="true">
            <i className="y" style={{ flexGrow: spend }} />
            {ROOM.map((r) => <i key={r} style={{ flexGrow: 100 }} />)}
          </div>
        </div>
        <div>
          <h3>In The ZAO<b>You hold 10% of the vote</b></h3>
          <div className="vb g" aria-hidden="true">
            <i className="y" style={{ flexGrow: 26 }} />
            {ROOM.map((r) => <i key={r} style={{ flexGrow: r }} />)}
          </div>
        </div>
      </div>
      <small>
        An example with six people. On the left, five others hold 100 tokens each. On the right, you ranked fourth in one
        room: 26 of 272 Respect.
      </small>
    </div>
  )
}
