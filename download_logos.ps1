[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12
$urls = @{
  "gpay.png" = "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f2/Google_Pay_Logo.svg/512px-Google_Pay_Logo.svg.png"
  "paytm.png" = "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Paytm_Logo_%28standalone%29.svg/512px-Paytm_Logo_%28standalone%29.svg.png"
  "phonepe.png" = "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/PhonePe_Logo.svg/512px-PhonePe_Logo.svg.png"
  "upi.png" = "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e1/UPI-Logo-vector.svg/512px-UPI-Logo-vector.svg.png"
}
foreach ($file in $urls.Keys) {
  $url = $urls[$file]
  $dest = "assets\$file"
  Write-Host "Downloading $file..."
  try {
      Invoke-WebRequest -Uri $url -OutFile $dest -UserAgent "Mozilla/5.0"
      Write-Host "Successfully downloaded $file"
  } catch {
      Write-Host "Failed to download $file : $_"
  }
}
