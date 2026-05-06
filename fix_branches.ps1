$file = 'C:\Users\Chandru\.gemini\antigravity\scratch\livefit-fitness\index.html'
$html = [System.IO.File]::ReadAllText($file, [System.Text.Encoding]::UTF8)

# Branch name replacements - order matters (specific first)
$html = $html -replace 'Velachery, Chennai – 600042', 'Karapakkam, Chennai – 600097'
$html = $html -replace 'Perungudi, Chennai – 600096', 'Kelambakkam, Chennai – 600130'
$html = $html -replace 'LiveFit Fitness Studio – Velachery', 'LiveFit Fitness Studio – Karapakkam'
$html = $html -replace 'LiveFit Fitness Studio – Perungudi', 'LiveFit Fitness Studio – Kelambakkam'
$html = $html -replace 'Velachery Branch', 'Karapakkam Branch'
$html = $html -replace 'Perungudi Branch', 'Kelambakkam Branch'
$html = $html -replace 'Velachery Member', 'Karapakkam Member'
$html = $html -replace 'Kelambakkam Member', 'Kelambakkam Member'
$html = $html -replace 'Velachery &amp; Perungudi', 'Karapakkam &amp; Kelambakkam'
$html = $html -replace 'Velachery &amp; Kelambakkam', 'Karapakkam &amp; Kelambakkam'
$html = $html -replace 'Karapakkam &amp; Perungudi', 'Karapakkam &amp; Kelambakkam'
$html = $html -replace 'at LiveFit Karapakkam', 'at LiveFit Karapakkam'
$html = $html -replace 'value="karapakkam"', 'value="karapakkam"'
$html = $html -replace 'value="kelambakkam"', 'value="kelambakkam"'
$html = $html -replace '>Velachery<', '>Karapakkam<'
$html = $html -replace '>Perungudi<', '>Kelambakkam<'
$html = $html -replace 'Velachery, Chennai', 'Karapakkam, Chennai'
$html = $html -replace 'Perungudi, Chennai', 'Kelambakkam, Chennai'
$html = $html -replace 'LiveFit Velachery', 'LiveFit Karapakkam'
$html = $html -replace 'LiveFit Perungudi', 'LiveFit Kelambakkam'
$html = $html -replace 'WhatsApp Velachery', 'WhatsApp Karapakkam'
$html = $html -replace 'WhatsApp Perungudi', 'WhatsApp Kelambakkam'
$html = $html -replace 'joining LiveFit Velachery', 'joining LiveFit Karapakkam'
$html = $html -replace 'joining LiveFit Perungudi', 'joining LiveFit Kelambakkam'
$html = $html -replace 'Velachery+Chennai', 'Karapakkam+Chennai'
$html = $html -replace 'Perungudi+Chennai', 'Kelambakkam+Chennai'
$html = $html -replace 'Velachery\b', 'Karapakkam'
$html = $html -replace 'Perungudi\b', 'Kelambakkam'
$html = $html -replace 'velachery\b', 'karapakkam'
$html = $html -replace 'perungudi\b', 'kelambakkam'

# Update hero headline and sub
$html = $html -replace 'Transform<br/>Your Body\.<br/>\s*<span class="hero-highlight">Build Your Best Life\.</span>', 'Transform<br/>Your Body.<br/><span class="hero-highlight">Elevate Your Life.</span>'
$html = $html -replace 'Premium Gym in Chennai &nbsp;\|&nbsp; Karapakkam &amp; Kelambakkam', 'Premium Fitness Experience | Karapakkam &amp; Kelambakkam'
$html = $html -replace 'Premium Gym in Chennai &nbsp;\|&nbsp;.*?</p>', 'Premium Fitness Experience | Karapakkam &amp; Kelambakkam</p>'
$html = $html -replace '>Start Today<', '>Join Today<'

[System.IO.File]::WriteAllText($file, $html, [System.Text.Encoding]::UTF8)
Write-Host "Done! All branch names and hero updated."
