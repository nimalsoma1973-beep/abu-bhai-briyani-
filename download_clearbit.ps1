$urls = @{
  "gpay.png" = "https://logo.clearbit.com/pay.google.com"
  "paytm.png" = "https://logo.clearbit.com/paytm.com"
  "phonepe.png" = "https://logo.clearbit.com/phonepe.com"
  "upi.png" = "https://logo.clearbit.com/bhimupi.org.in"
}
foreach ($file in $urls.Keys) {
  $url = $urls[$file]
  $dest = "assets\$file"
  Write-Host "Downloading $file from $url..."
  try {
      Invoke-WebRequest -Uri $url -OutFile $dest
      Write-Host "Successfully downloaded $file"
  } catch {
      Write-Host "Failed to download $file : $_"
  }
}
