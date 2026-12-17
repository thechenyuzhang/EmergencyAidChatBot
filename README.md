# Emergency Aid Chatbot · ArchHack 2016 archive

> **Historical software prototype only.** The stored material is unverified and unsuitable for emergencies or medical decisions. Study the messaging interface offline.

Chenyu Zhang, Yashasvi Rana, Muhammad Tahsin Sharif and Haonan Song built this project to explore how little typing a conversational menu might require. One detail shaped how I think about time-sensitive interfaces. A keyword can shorten a valid interaction while making a near miss harder to recover from.

## What happens to a message?

[The webhook](index.js#L41-L65) compares the incoming text with two fixed phrases. The comparisons are exact, so a case change or trailing space can send an otherwise recognizable phrase to the fallback.

| Input or event | Observable behavior |
|---|---|
| Fictional text `demo` | Selects the fallback reply for the sender |
| Either recognized phrase | Calls the corresponding prepared response |
| Provider rejects the outgoing request | Logs a generic delivery failure |

The incoming handler acknowledges receipt independently of delivery. A successful HTTP acknowledgment cannot tell us that the sender saw the reply.

[The offline harness](check-webhook.js) replaces the server and network dependencies. It covers missing configuration, accepted and rejected verification challenges, all three text paths and redacted failure logs. No messages were sent. No clinical evaluation was performed.

<details>
<summary>Offline checks and integration boundaries</summary>

Use Node 18 or newer. The checks need no Messenger account.

```sh
node --check index.js
node check-webhook.js
```

The harness creates temporary credentials in memory. The archived integration reads `MESSENGER_PAGE_TOKEN` and `MESSENGER_VERIFY_TOKEN` from the environment. Keep both out of version control and retire previously exposed credentials. The reply helper sends authorization in a header. A verification challenge alone cannot authenticate incoming message bodies. The legacy endpoint and dependencies remain unverified for live use.

[The speech experiment](Speaking_Testing_index.js) is separate. The historical `injuries.json` file contains a JavaScript declaration despite its filename.

</details>
