Brishab Chalise - brisab.com.np main website (server-friendly split version)
==========================================================================

WHY THIS VERSION?
The old single index.html was 1.8MB with all photos embedded inside it as
base64 text. Many shared hosts delete such files automatically (antivirus /
Imunify360 / ModSecurity sees a huge HTML full of encoded data and flags it).
This version keeps index.html small and puts photos, CSS and JavaScript in
normal separate files, so the server should accept it.

UPLOAD STEPS
1. Backup your old website first (download public_html or use cPanel backup).
2. Open cPanel > File Manager > public_html.
3. Upload brisab-main-website-server.zip into public_html.
4. Right-click the ZIP > Extract. index.html must be directly inside
   public_html, with the assets folder beside it.
5. Open https://brisab.com.np and https://brisab.com.np/about to check.

IF index.html STILL GETS DELETED
- cPanel > Virus Scanner / Imunify360: check the quarantine/history and
  whitelist or restore the file.
- cPanel > ModSecurity: check logs; temporarily disable for this domain
  only if your host allows it, then re-enable and ask support to whitelist.
- Check upload/file-size limits in cPanel.
- Ask host support: "My index.html is deleted immediately after upload.
  Please check Imunify360/ModSecurity logs for brisab.com.np and whitelist it."
- Upload via FTP (FileZilla) instead of File Manager and watch the result.
Never share your hosting password in chat.
