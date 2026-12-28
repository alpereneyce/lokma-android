$ErrorActionPreference='Stop'
$PSNativeCommandUseErrorActionPreference=$true
Set-Location $PSScriptRoot
$j='../jdk17.0.21_1/bin'
$b='../android-15'
$a='../android-35/android.jar'
New-Item -Force -ItemType Directory out/classes | Out-Null
& "$j/javac.exe" --release 8 -classpath $a -d out/classes MainActivity.java
& "$j/jar.exe" cf out/code.jar -C out/classes .
& "$j/java.exe" -cp "$b/lib/d8.jar" com.android.tools.r8.D8 --min-api 26 --lib $a --output out out/code.jar
& "$b/aapt2.exe" compile --dir res -o out/res.zip
& "$b/aapt2.exe" link -I $a --manifest AndroidManifest.xml -A assets -o out/base.apk out/res.zip
& "$j/jar.exe" uf out/base.apk -C out classes.dex
& "$b/zipalign.exe" -f 4 out/base.apk out/aligned.apk
$d="$HOME/.android/pusula"
New-Item -Force -ItemType Directory $d | Out-Null
if(!(Test-Path "$d/key.p12")){
 $env:PUSULAPASS=[guid]::NewGuid().ToString('N')
 $env:PUSULAPASS | ConvertTo-SecureString -AsPlainText -Force | ConvertFrom-SecureString | Set-Content "$d/pass"
 & "$j/keytool.exe" -genkeypair -keystore "$d/key.p12" -storepass:env PUSULAPASS -alias pusula -keyalg RSA -keysize 2048 -validity 10000 -dname CN=Pusula
}
$env:PUSULAPASS=ConvertFrom-SecureString (Get-Content "$d/pass" | ConvertTo-SecureString) -AsPlainText
& "$j/java.exe" -jar "$b/lib/apksigner.jar" sign --ks "$d/key.p12" --ks-pass env:PUSULAPASS --out Pusula.apk out/aligned.apk
Remove-Item Env:PUSULAPASS
& "$j/java.exe" -jar "$b/lib/apksigner.jar" verify --verbose Pusula.apk
