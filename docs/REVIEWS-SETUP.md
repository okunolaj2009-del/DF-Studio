# Turn on saved customer reviews

GitHub Pages cannot store data, so reviews are saved in a free Google Sheet that you own. Visitors rate and comment on the website, you approve each review, and approved reviews show on the homepage.

1. Go to sheets.google.com and create a new blank sheet named "DF+ Studio Reviews".
2. Click **Extensions > Apps Script**. Delete the sample code and paste in everything from `backend/google-apps-script/Code.gs`. Optionally put your email in `NOTIFY_EMAIL` to be told about new reviews. Click Save.
3. Click **Deploy > New deployment > Web app**. Set **Execute as: Me** and **Who has access: Anyone**. Click Deploy and allow the permissions.
4. Copy the **Web app URL** (it starts with `https://script.google.com/macros/s/`).
5. Open `js/config.js` in the website files and paste it: `window.DFCONFIG={reviewsUrl:'PASTE_URL_HERE'};`. Commit and push to GitHub.
6. Test: send a review on the website, open the sheet and you will see a new row with Approved = no. Change it to **yes** and refresh the website to see it.

How it stays safe
- Nothing is shown until you approve it, so spam and abuse never appear.
- Reviews are shown as plain text only, so no code can run through the form.
- A hidden bot trap, a limit of one review per visitor every 10 minutes, length limits and cleaning of special characters are built in.
- Only the script address is public. Your sheet stays private to you.
- Without step 5, the review form simply opens WhatsApp with the review ready to send.

If you change the script later, use **Deploy > Manage deployments > Edit > New version** so the website address stays the same.
