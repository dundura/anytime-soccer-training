// Same layout the server sends (AST-back app/api/collabPortal), so the popup shows the email as it will arrive.
const esc = (s: unknown) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const linkify = (s: string) => s.replace(/(https?:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1" style="color:#DC373E;font-weight:bold;text-decoration:none;">$1</a>')
  .replace(/(^|[\s(])(www\.[a-z0-9.-]+\.[a-z]{2,}[^\s<]*[^\s<.,)])/gi, '$1<a href="https://$2" style="color:#DC373E;font-weight:bold;text-decoration:none;">$2</a>')
const collabHtml = (subject: string, text: string) => {
  const blocks = String(text).split(/\n{2,}/).map((p: string) => p.trim()).filter(Boolean)
  const body = blocks.map((p: string) => {
    const lines = p.split('\n')
    if (lines.every((l: string) => /^\d+\.\s/.test(l))) {
      return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#F5F8FB;border-left:4px solid #DC373E;border-radius:4px;margin:0 0 16px;"><tr><td style="padding:16px 18px 2px;">' +
        lines.map((l: string) => { const m = l.match(/^(\d+)\.\s+(.*)$/) as RegExpMatchArray; return '<table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%"><tr><td width="40" valign="top" style="padding:0 0 14px;"><div style="width:28px;height:28px;line-height:28px;border-radius:14px;background:#F97316;color:#ffffff;font-weight:800;font-size:14px;text-align:center;">' + m[1] + '</div></td><td valign="top" style="padding:3px 0 14px;font-size:15px;line-height:1.55;color:#0F3154;">' + linkify(esc(m[2])) + '</td></tr></table>' }).join('') +
        '</td></tr></table>'
    }
    return '<p style="margin:0 0 16px;">' + linkify(esc(p)).replace(/\n/g, '<br>') + '</p>'
  }).join('')
  return '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#f1f5f9;margin:0;"><tr><td align="center" style="padding:28px 12px;">' +
    '<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" align="center" style="max-width:600px;width:100%;font-family:Arial,Helvetica,sans-serif;">' +
    '<tr><td bgcolor="#1e3a8a" style="background:#1e3a8a;background-color:#1e3a8a;background-image:linear-gradient(135deg,#1e3a8a,#2563eb);border-radius:16px 16px 0 0;padding:26px 36px;text-align:center;">' +
    '<div style="color:#bfdbfe;font-size:11px;font-weight:bold;letter-spacing:3px;margin-bottom:8px;">ANYTIME SOCCER TRAINING</div>' +
    '<div style="color:#ffffff;font-size:24px;font-weight:800;line-height:1.25;">' + esc(String(subject).replace(/^re:\s*/i, '')) + '</div></td></tr>' +
    '<tr><td style="background:#ffffff;border-top:5px solid #F97316;border-radius:0 0 16px 16px;padding:28px 36px 18px;font-size:16px;line-height:1.65;color:#334155;">' + body + '</td></tr>' +
    '</table></td></tr></table>'
}
export { collabHtml };
