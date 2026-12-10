# Signup form → Google Sheet

1. Open the Google Sheet **NorCal Ride Report — Signups** (or any Sheet you choose).
2. **Extensions → Apps Script.** Delete what's there, paste in `Code.gs` from this folder, click **Save**.
3. **Deploy → New deployment.** Click the gear, choose **Web app**.
   - Execute as: **Me**
   - Who has access: **Anyone**
4. Click **Deploy**, approve the Google permission screens, and copy the **Web app URL** (ends in `/exec`).
5. In the repo, open `_config.yml` and paste it into `signup_endpoint: ""` between the quotes. Commit.

Test: subscribe on the site with your own email. A row should appear in the **Signups** tab within a few seconds.
Duplicate emails are ignored. Until step 5 is done, the form tells visitors signups open soon and shows the contact email.
