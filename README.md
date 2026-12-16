# Emergency Aid Chatbot · ArchHack 2016 archive

> **Historical prototype.** The stored material is unverified and unsuitable for real emergencies or medical decisions. This repository is intended for offline study of a messaging interface.

Built by Chenyu Zhang, Yashasvi Rana, Muhammad Tahsin Sharif and Haonan Song. The team explored how a short message could select a prepared response when a user might have little time to navigate a menu.

## Trace one message without sending it

For a fictional input such as `demo`, follow the text branch in [the webhook](index.js). An unrecognized keyword reaches the fallback message. The handler constructs a reply for the sender and acknowledges the incoming event. This is a fixed routing example. The separate [speech experiment](Speaking_Testing_index.js) explores a different interaction path.

The historical `injuries.json` contains a JavaScript declaration despite its filename. Treat it as source material rather than a standalone JSON document.

## Offline checks

```sh
node --check index.js
node check-webhook.js
```

Use Node 18 or newer. The first command checks syntax. The second uses temporary in-memory test values and replaces the server and network dependencies. It checks missing configuration, accepted and rejected verification challenges, and that transport errors do not expose credentials in the application log. Neither command needs a Messenger account.

## Archive boundaries

The shared reply helper sends the page token in an authorization header and reports failures without logging provider responses. The integration requires `MESSENGER_PAGE_TOKEN` and `MESSENGER_VERIFY_TOKEN` from the environment. Keep both out of version control. Retire any credentials that previously appeared in source, even after the file changes. A webhook verification challenge alone does not authenticate incoming message bodies. The legacy endpoint and dependencies have not been validated for live use.

No messages were sent, and the project has no clinical evaluation.
