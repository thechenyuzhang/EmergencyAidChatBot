# Emergency Aid Chatbot • ArchHack 2016 archive

This team prototype explored how a messaging interface could route a keyword to a stored answer. Built by Chenyu Zhang, Yashasvi Rana, Muhammad Tahsin Sharif and Haonan Song.

## How it works

Read [the webhook](index.js) for request routing and [the speech experiment](Speaking_Testing_index.js) for a separate interaction path. Despite its extension, `injuries.json` contains a JavaScript variable declaration. The historical content is unverified and unsuitable for emergency or medical use.

The handler now expects `MESSENGER_PAGE_TOKEN` and `MESSENGER_VERIFY_TOKEN` in the process environment. Keep them out of source control and retire any previously committed credentials. The syntax check below does not start a listener or send messages.

## Offline check

```sh
node --check index.js
```

## Results and limits

The webhook parses locally. Its handler returns immediately after sending the verification challenge. No Messenger call, clinical evaluation or emergency response was performed. This archive is for studying the interface and code structure only.
