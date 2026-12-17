# Shadow5S submissions inbox

When someone taps **Share my tools** in Shadow5S, their tools are sent to a small
Google Apps Script web app that runs on the library owner's Google account. It saves
each submission as a JSON file in a Google Drive folder called **Shadow5S submissions**
and emails the owner. The owner reviews submissions in the app (**Library → Inbox**)
and approves or rejects each tool.

Free, no server to run, and nothing to maintain.

## Setup (about 10 minutes, once)

1. Sign in to the Google account that should receive submissions, then open
   **https://script.google.com** and click **New project**.
2. Delete the sample code, paste in everything from [`Code.gs`](Code.gs), and click
   **Save** (name the project "Shadow5S inbox").
3. In the function menu at the top choose **setup** and click **Run**. Google asks for
   permission (Drive, sending email as you, and fetching web pages so short
   Amazon links like a.co/d/… can be expanded for the Lean Store); click **Review permissions**, pick your
   account, then **Advanced → Go to Shadow5S inbox → Allow**. This is your own script,
   which is why Google shows the "unverified" warning.
4. Open **Execution log**. It shows your **owner key**. Keep it private: it is what lets
   a device open the inbox.
5. Click **Deploy → New deployment**, gear icon → **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
   Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).
6. Put the URL in `welcome.json` as `"inboxUrl"` (or send it to whoever maintains the app).
   The URL only lets people send submissions; it can't read the inbox.
7. On each of your devices, open Shadow5S → Library → **Library owner settings**, paste
   the owner key under **Inbox key**, and tap **Save inbox key**.

## Updating the script later

Paste the new code, **Save**, then **Deploy → Manage deployments → Edit (pencil) →
Version: New version → Deploy**. The URL stays the same.

## Lean Store links

The same script expands short Amazon links (a.co, amzn.to) when the store owner shares
a product from the Amazon app to Shadow5S. Only devices with the owner key can use it.

## Limits

- Up to 30 tools and about 15 MB per submission, 300 submissions a day.
- Handled submissions move to the `done` subfolder; nothing is deleted.
