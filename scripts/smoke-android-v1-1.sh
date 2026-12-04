#!/usr/bin/env bash
set -euo pipefail
mkdir -p diagnostics
APK=$(find android/app/build/outputs/apk/release -name '*.apk' -type f -print -quit)
test -s "$APK"
PKG=com.hortifruti.verdelimao
adb install -r "$APK"
adb logcat -c
adb shell am force-stop "$PKG" || true
adb shell am start -W -n "$PKG/.MainActivity" | tee diagnostics/launch.txt
sleep 32
adb logcat -d -v threadtime > diagnostics/logcat.txt
adb shell dumpsys activity activities > diagnostics/activities.txt || true
adb shell screencap -p /sdcard/horti-smoke.png || true
adb pull /sdcard/horti-smoke.png diagnostics/screenshot.png || true
grep -E -A 12 'FATAL EXCEPTION|AndroidRuntime:|ReactNativeJS:|Fatal signal|Unable to load script' diagnostics/logcat.txt | tail -n 100 || true
PID=$(adb shell pidof "$PKG" | tr -d '\r' || true)
echo "pidof: $PID" | tee diagnostics/result.txt
if [ -z "$PID" ]; then
  echo "FALHA: Hortifruti fecha sozinho ao iniciar." | tee -a diagnostics/result.txt
  exit 1
fi
echo "OK: Hortifruti aberto após 32 segundos." | tee -a diagnostics/result.txt
