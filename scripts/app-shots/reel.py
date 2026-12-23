"""Drives Reel in the emulator and saves pictures (and the screen's structure, to debug) in shots/."""
import os, re, subprocess, time

APP = "com.ahmadnayfeh.reel"
os.makedirs("shots", exist_ok=True)


def adb(*a, out=False):
    r = subprocess.run(["adb", *a], capture_output=True)
    if r.returncode:
        print("adb", a, r.stderr.decode()[:300])
    return r.stdout if out else None


def sh(c):
    return adb("shell", c, out=True).decode(errors="replace")


def dump():
    sh("uiautomator dump /sdcard/ui.xml")
    return adb("exec-out", "cat", "/sdcard/ui.xml", out=True).decode(errors="replace")


def tap(attr, value, nth=0):
    """Taps the nth element whose attribute (text, resource-id, content-desc) contains the value."""
    xml = dump()
    hits = [m for m in re.findall(r"<node [^>]*>", xml) if re.search(rf'{attr}="[^"]*{re.escape(value)}[^"]*"', m)]
    if len(hits) <= nth:
        print("NOT FOUND", attr, value)
        return False
    x1, y1, x2, y2 = map(int, re.search(r'bounds="\[(\d+),(\d+)\]\[(\d+),(\d+)\]"', hits[nth]).groups())
    sh(f"input tap {(x1 + x2) // 2} {(y1 + y2) // 2}")
    time.sleep(2)
    return True


def shot(name):
    time.sleep(1.5)
    open(f"shots/{name}.png", "wb").write(adb("exec-out", "screencap", "-p", out=True))
    open(f"shots/{name}.xml", "w").write(dump())
    print("shot", name)


adb("install", "-g", "public/apps/reel/reel.apk")
print(sh(f"pm list packages {APP}"), sh("getprop ro.product.cpu.abilist"))
adb("push", "samples/محاضرات", "/sdcard/Movies/")
adb("push", "samples/مشاريع", "/sdcard/Movies/")
adb("push", "samples/أصوات", "/sdcard/Music/")
sh("content call --uri content://media --method scan_volume --arg external_primary")
time.sleep(5)
sh(f"cmd locale set-app-locales {APP} --user 0 --locales ar")
sh("settings put global sysui_demo_allowed 1")
for c in ("enter", "clock -e hhmm 0930", "battery -e level 100 -e plugged false", "network -e wifi show -e level 4 -e mobile hide", "notifications -e visible false"):
    sh(f"am broadcast -a com.android.systemui.demo -e command {c}")


def home(tab="nav_videos"):
    """Opens the app on a tab (it remembers the last one). The update offer is put off."""
    sh(f"am force-stop {APP}")
    sh(f"am start -W -n {APP}/.MainActivity")
    time.sleep(6)
    if "لاحقًا" in dump():
        tap("text", "لاحقًا")
    tap("resource-id", tab)


for mode in ("no", "yes"):
    sh(f"cmd uimode night {mode}")
    home()
    shot(f"videos-{mode}")
    tap("resource-id", "nav_music")
    shot(f"music-{mode}")

home()
tap("text", "محاضرات")
shot("folder")
sh("cmd uimode night no")
home()
tap("text", "محاضرات")
shot("folder-light")
sh("cmd uimode night yes")

# A video with its subtitle, then its controls.
tap("text", "مقدمة في معالجة الصور")
time.sleep(6)
shot("player")
sh("input tap 1200 540")
time.sleep(1)
open("shots/player-controls.png", "wb").write(adb("exec-out", "screencap", "-p", out=True))
shot("player-later")

# A song, then its full screen.
home("nav_music")
tap("text", "أصوات")
shot("songs")
tap("text", "مطر على النافذة")
time.sleep(4)
shot("song-after-tap")
if tap("resource-id", "miniTitle"):
    shot("now-playing")
home()
tap("content-desc", "خيارات") or tap("content-desc", "More options")
tap("text", "الإعدادات")
shot("settings")
sh("logcat -d -b crash > /sdcard/crash.txt")
print(sh("cat /sdcard/crash.txt")[:3000])
