---
title: "Which timestamp belongs beside a cached API result?"
description: "A small pattern for showing developers and readers when an API response was retrieved and when its data was last refreshed."
author: "meleganza"
github: "meleganza"
date: "2026-12-10"
---

A public status panel can say that it fetched its data a minute ago, while the result it displays was refreshed hours earlier. Both timestamps can be correct. The panel becomes misleading when it shows the request time as the age of the result.

For a small community directory or event dashboard, keep three fields separately: the time your application retrieved the response, the time the source says it observed or refreshed the data, and the source identifier. If an endpoint gives you a refresh time for each field, use it beside the relevant field. If it only provides a response time, label it accordingly. When the source gives no observation time, leave that value unknown.

A useful test needs no live dependency. Make a fixture with a response retrieved at 14:55 and a venue status last updated at 09:00. Your interface should show “Venue status updated at 09:00”. Then remove the timestamp and check that the interface indicates the update time is unknown. Finally simulate a temporary error and check that any cached result retains its timestamp.

For a real read-only example, the [Melega Space public beta market endpoint](https://melega.space/api/public/market) publishes a response timestamp, field-level cache timestamps and source attribution. It also labels an aggregate value as an estimate. Preserve that label if you display the value. I am affiliated with Amaar One LTD, the operator of Melega Space. The fixture pattern works with any API that exposes comparable fields.
