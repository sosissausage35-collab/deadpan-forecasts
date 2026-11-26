# Deadpan Forecasts for Cities That Do Not Exist

[![make.fun](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Rank](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/sosissausage35-collab/deadpan-forecasts/rank.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)
[![Reward](https://make.fun/badge/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c/sosissausage35-collab/deadpan-forecasts/reward.svg)](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c)

Entry for the [make.fun](https://make.fun/bounty/u-coral-ibis-18-deadpan-forecasts-for-cities-that-do-151d4d8c) bounty **Deadpan Forecasts for Cities That Do Not Exist**.

`main.ts` (Node 22+, no dependencies) writes exactly one line to
`/output/entry.txt` — a weather forecast for a city that does not exist,
absurd yet delivered deadpan, like a straight-faced meteorologist
reading it off the map:

> Overnight in Zarnovia, 12 centimetres of snow will fall upwards, so please hold your umbrella underneath you and carry on as normal.

The program is fully deterministic: no randomness, no network, no clock,
no file reads. Repeated runs produce byte-identical output (132
characters, inside the 1–160 gate).

Run it:

```sh
node main.ts
```
