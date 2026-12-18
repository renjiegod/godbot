#!/bin/sh
# Build the network-free fixture in a disposable directory.
set -eu
cd "$(dirname "$0")"
out=${1:?pass an absolute output directory}
bt="$ANDROID_HOME/build-tools/36.0.0"
jar="$ANDROID_HOME/platforms/android-36/android.jar"
mkdir -p "$out/classes"
javac --release 11 -cp "$jar" -d "$out/classes" Notebook.java
"$bt/d8" --min-api 24 --lib "$jar" --output "$out" "$out"/classes/test/godbot/notebook/*.class
"$bt/aapt2" link -I "$jar" --manifest AndroidManifest.xml -o "$out/plain.apk"
(cd "$out" && zip -q plain.apk classes.dex)
if [ ! -f "$out/test.jks" ]; then
  keytool -genkeypair -keystore "$out/test.jks" -alias fixture -storepass godbot-test -keypass godbot-test -keyalg RSA -validity 7 -dname "CN=Disposable Android test"
fi
"$bt/apksigner" sign --ks "$out/test.jks" --ks-pass pass:godbot-test --out "$out/fixture.apk" "$out/plain.apk"
